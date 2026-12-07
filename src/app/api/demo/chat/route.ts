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
  mode: "openai" | "gemini" | "fallback";
}

function parseAiJson(rawText: string): Omit<DemoActionResponse, "mode"> {
  const cleaned = rawText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  return JSON.parse(cleaned) as Omit<DemoActionResponse, "mode">;
}

async function tryOpenAI(
  apiKey: string,
  systemPrompt: string,
  history: ChatMessage[],
  message: string
): Promise<DemoActionResponse | null> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const messages = [
      { role: "system" as const, content: systemPrompt },
      ...history.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      })),
      { role: "user" as const, content: message },
    ];

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.4,
        response_format: { type: "json_object" },
        messages,
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Erro na OpenAI em /api/demo/chat:", res.status, errText);
      return null;
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string | null } }>;
    };
    const rawText = data.choices?.[0]?.message?.content?.trim();
    if (!rawText) return null;

    const parsed = parseAiJson(rawText);
    return {
      reply: parsed.reply,
      action: parsed.action ?? "NONE",
      slot: parsed.slot,
      serviceName: parsed.serviceName,
      customerName: parsed.customerName,
      mode: "openai",
    };
  } catch (error) {
    console.error("Erro/timeout na OpenAI em /api/demo/chat:", error);
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function tryGemini(
  apiKey: string,
  systemPrompt: string,
  preset: NichePreset,
  history: ChatMessage[],
  message: string
): Promise<DemoActionResponse | null> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-3.8-flash",
      systemInstruction: systemPrompt,
    });

    const historyText = history
      .slice(-6)
      .map((m) => `${m.role === "user" ? "Cliente" : preset.assistantName}: ${m.content}`)
      .join("\n");

    const prompt = historyText
      ? `Histórico recente:\n${historyText}\n\nNova mensagem do cliente: ${message}`
      : `Mensagem do cliente: ${message}`;

    const result = await Promise.race([
      model.generateContent(prompt, { signal: controller.signal }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Gemini timeout (8s)")), 8000)
      ),
    ]);
    const rawText = result.response.text().trim();
    const parsed = parseAiJson(rawText);

    return {
      reply: parsed.reply,
      action: parsed.action ?? "NONE",
      slot: parsed.slot,
      serviceName: parsed.serviceName,
      customerName: parsed.customerName,
      mode: "gemini",
    };
  } catch (aiError) {
    console.error("Erro/timeout no Gemini em /api/demo/chat:", aiError);
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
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
    lower.includes("custa") ||
    lower.includes("quanto") ||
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

    const systemPrompt = buildSystemPrompt(preset, bookedSlots);
    const history = Array.isArray(body.history) ? body.history : [];

    const openAiKey = process.env.OPENAI_API_KEY;
    if (openAiKey) {
      const openAiResponse = await tryOpenAI(
        openAiKey,
        systemPrompt,
        history,
        message
      );
      if (openAiResponse) {
        return NextResponse.json(openAiResponse);
      }
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const geminiResponse = await tryGemini(
        geminiKey,
        systemPrompt,
        preset,
        history,
        message
      );
      if (geminiResponse) {
        return NextResponse.json(geminiResponse);
      }
    }

    return NextResponse.json(
      runFallbackResponder(preset, message, bookedSlots)
    );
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
