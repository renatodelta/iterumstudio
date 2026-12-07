import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { getNichePreset, NichePreset } from "@/lib/presets/niches";
import { buildSystemPrompt } from "@/lib/ai/prompt-builder";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface DemoChatBody {
  nicheId: string;
  message: string;
  history?: ChatMessage[];
  bookedSlots?: string[];
}

interface DemoActionResponse {
  reply: string;
  action: "NONE" | "BOOK" | "CANCEL";
  slot?: string;
  serviceName?: string;
  customerName?: string;
  mode: "gemini" | "fallback";
}

function runFallbackResponder(
  preset: NichePreset,
  message: string,
  bookedSlots: string[]
): DemoActionResponse {
  const lower = message.toLowerCase();
  const availableSlots = preset.sampleSlots.filter(
    (s) => !bookedSlots.includes(s)
  );

  // Detecta se o usuário mencionou algum horário específico
  const mentionedSlot = preset.sampleSlots.find((slot) =>
    lower.includes(slot)
  );

  // Detecta intenção de cancelamento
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

  // Detecta intenção de valores/serviços
  if (
    lower.includes("valor") ||
    lower.includes("preço") ||
    lower.includes("preco") ||
    lower.includes("serviço") ||
    lower.includes("servico")
  ) {
    const lista = preset.services
      .map((s) => `• ${s.name}: ${s.priceLabel} (${s.durationMinutes} min)`)
      .join("\n");
    return {
      reply: `Esses são os nossos serviços no ${preset.businessName}:\n${lista}\n\nHorários livres hoje: ${availableSlots.join(", ")}. Qual você prefere?`,
      action: "NONE",
      mode: "fallback",
    };
  }

  // Detecta agendamento com horário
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
      reply: `Perfeito! Agendei *${matchedService.name}* às *${mentionedSlot}* com ${preset.professionalName}. Você receberá um lembrete automático antes do horário!`,
      action: "BOOK",
      slot: mentionedSlot,
      serviceName: matchedService.name,
      customerName: `${preset.clientLabel} Demo`,
      mode: "fallback",
    };
  }

  // Resposta padrão orientando horários
  return {
    reply: `Aqui é ${preset.assistantName} (${preset.businessName}). Temos horários livres hoje às ${availableSlots.join(", ")}. Qual serviço e horário você gostaria de agendar?`,
    action: "NONE",
    mode: "fallback",
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as DemoChatBody;
    const preset = getNichePreset(body.nicheId);
    const bookedSlots = Array.isArray(body.bookedSlots) ? body.bookedSlots : [];
    const message = (body.message ?? "").trim();

    if (!message) {
      return NextResponse.json(
        { error: "Mensagem vazia" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        runFallbackResponder(preset, message, bookedSlots)
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: buildSystemPrompt(preset, bookedSlots),
    });

    const historyText = (body.history ?? [])
      .slice(-6)
      .map((m) => `${m.role === "user" ? "Cliente" : preset.assistantName}: ${m.content}`)
      .join("\n");

    const prompt = historyText
      ? `Histórico recente:\n${historyText}\n\nNova mensagem do cliente: ${message}`
      : `Mensagem do cliente: ${message}`;

    const result = await model.generateContent(prompt);
    const rawText = result.response.text().trim();

    // Remove eventuais cercas de markdown caso o modelo envie ```json
    const cleaned = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```\s*$/i, "")
      .trim();

    const parsed = JSON.parse(cleaned) as Omit<DemoActionResponse, "mode">;

    return NextResponse.json({
      reply: parsed.reply,
      action: parsed.action ?? "NONE",
      slot: parsed.slot,
      serviceName: parsed.serviceName,
      customerName: parsed.customerName,
      mode: "gemini",
    } satisfies DemoActionResponse);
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
