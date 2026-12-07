import { NextRequest, NextResponse } from "next/server";
import { getNichePreset, NichePreset } from "@/lib/presets/niches";
import { buildSystemPrompt, resolveAssistantName } from "@/lib/ai/prompt-builder";
import { LlmChatMessage, runStructuredChatWithFallback } from "@/lib/ai/json-llm";
import { checkRateLimit } from "@/lib/security/rate-limit";

interface DemoChatBody {
  nicheId?: string;
  assistantName?: string;
  message?: string;
  history?: LlmChatMessage[];
  bookedSlots?: string[];
}

interface DemoActionPayload {
  reply: string;
  action: "NONE" | "BOOK" | "CANCEL" | "RESCHEDULE" | "HANDOFF";
  slot?: string;
  serviceName?: string;
  customerName?: string;
}

interface DemoActionResponse extends DemoActionPayload {
  mode: "openai" | "gemini" | "fallback";
}

function runFallbackResponder(
  preset: NichePreset,
  assistantName: string,
  message: string,
  bookedSlots: string[]
): DemoActionResponse {
  const lower = message.toLowerCase();
  const availableSlots = preset.sampleSlots.filter((s) => !bookedSlots.includes(s));
  const mentionedSlot = preset.sampleSlots.find((slot) => lower.includes(slot));

  if (lower.includes("cancel") || lower.includes("desmarcar")) {
    if (mentionedSlot && bookedSlots.includes(mentionedSlot)) {
      return {
        reply: `Tudo bem! Cancelei o horário das ${mentionedSlot} com ${preset.professionalName}. Se quiser remarcar para outro dia, é só me avisar!`,
        action: "CANCEL",
        slot: mentionedSlot,
        mode: "fallback",
      };
    }
    return {
      reply: `Claro! Nossa política pede ${preset.minCancelHours}h de antecedência. Qual horário você gostaria de cancelar?`,
      action: "NONE",
      mode: "fallback",
    };
  }

  if (
    lower.includes("valor") ||
    lower.includes("preço") ||
    lower.includes("preco") ||
    lower.includes("custa") ||
    lower.includes("quanto") ||
    lower.includes("serviço") ||
    lower.includes("servico")
  ) {
    const lista = preset.services
      .map((s) => `• ${s.name}: ${s.priceLabel} (${s.durationMinutes} min)`)
      .join("\n");
    return {
      reply: `Esses são os nossos atendimentos no ${preset.businessName}:\n${lista}\n\nHorários livres hoje: ${availableSlots.join(", ")}. Qual você prefere?`,
      action: "NONE",
      mode: "fallback",
    };
  }

  if (mentionedSlot) {
    if (bookedSlots.includes(mentionedSlot)) {
      return {
        reply: `Poxa, o horário das ${mentionedSlot} já está ocupado! Temos livre hoje: ${availableSlots.join(", ") || "nenhum no momento"}. Algum desses funciona?`,
        action: "NONE",
        mode: "fallback",
      };
    }

    const matchedService =
      preset.services.find((s) =>
        lower.includes(s.name.toLowerCase().split(" ")[0])
      ) ?? preset.services[0];

    return {
      reply: `Perfeito! Agendei *${matchedService.name}* (${matchedService.durationMinutes} min) às *${mentionedSlot}* com ${preset.professionalName}. Você receberá um lembrete automático antes do horário!`,
      action: "BOOK",
      slot: mentionedSlot,
      serviceName: matchedService.name,
      customerName: `${preset.clientLabel} Demo`,
      mode: "fallback",
    };
  }

  return {
    reply: `Aqui é ${assistantName} (${preset.businessName}). Temos horários livres hoje às ${availableSlots.join(", ")}. Qual atendimento e horário você gostaria de agendar?`,
    action: "NONE",
    mode: "fallback",
  };
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const rate = checkRateLimit(`demo:chat:${ip}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Muitas mensagens em sequência. Aguarde alguns segundos." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  try {
    const body = (await req.json()) as DemoChatBody;
    const preset = getNichePreset(body.nicheId ?? "beleza");
    const assistantName = resolveAssistantName(body.assistantName ?? preset.assistantName);
    const bookedSlots = Array.isArray(body.bookedSlots) ? body.bookedSlots : [];
    const message = (body.message ?? "").trim().slice(0, 600);

    if (!message) {
      return NextResponse.json({ error: "Mensagem vazia" }, { status: 400 });
    }

    const systemPrompt = buildSystemPrompt(preset, bookedSlots, assistantName);
    const history = Array.isArray(body.history) ? body.history : [];

    const aiResult = await runStructuredChatWithFallback<DemoActionPayload>({
      systemPrompt,
      history,
      message,
      assistantLabel: assistantName,
    });

    if (aiResult?.data?.reply) {
      return NextResponse.json({
        reply: aiResult.data.reply,
        action: aiResult.data.action ?? "NONE",
        slot: aiResult.data.slot,
        serviceName: aiResult.data.serviceName,
        customerName: aiResult.data.customerName,
        mode: aiResult.mode,
      } satisfies DemoActionResponse);
    }

    return NextResponse.json(runFallbackResponder(preset, assistantName, message, bookedSlots));
  } catch (error) {
    console.error("Erro no /api/demo/chat:", error);
    return NextResponse.json(
      {
        reply: "Desculpe, tive uma instabilidade rápida aqui. Pode repetir o horário desejado?",
        action: "NONE",
        mode: "fallback",
      },
      { status: 200 }
    );
  }
}
