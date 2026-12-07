import { NextRequest, NextResponse } from "next/server";
import type { Niche } from "@prisma/client";
import { buildSofiaCommercialDemoPrompt } from "@/lib/ai/prompt-builder";
import { LlmChatMessage, runStructuredChatWithFallback } from "@/lib/ai/json-llm";
import { checkRateLimit } from "@/lib/security/rate-limit";

interface SofiaDemoBody {
  message?: string;
  history?: LlmChatMessage[];
  originNiche?: Niche;
  channel?: "whatsapp" | "web";
}

interface SofiaDemoPayload {
  reply: string;
  detectedNiche: Niche | null;
  stage: "QUALIFY" | "DEMO_EXPERIENCE" | "INVITE_TRIAL";
}

const VALID_NICHES = new Set<Niche>(["BEAUTY", "EDUCATION", "HEALTH"]);

function detectNicheFromText(text: string): Niche | null {
  const lower = text.toLowerCase();
  if (/cílio|cilios|sobrancelha|estética|estetica|salão|salao|manicure|barbearia|beleza/.test(lower)) {
    return "BEAUTY";
  }
  if (/aula|professor|professora|idioma|inglês|ingles|reforço|reforco|música|musica|tutor/.test(lower)) {
    return "EDUCATION";
  }
  if (/psicólog|psicolog|terapia|terapeuta|nutri|fono|clínica|clinica|paciente|consultório|consultorio|saúde|saude/.test(lower)) {
    return "HEALTH";
  }
  return null;
}

function runCommercialFallback(message: string, originNiche?: Niche): SofiaDemoPayload {
  const detected = originNiche ?? detectNicheFromText(message);

  if (detected === "BEAUTY") {
    return {
      reply:
        "Perfeito! Na área de Beleza, eu atendo seus clientes 24h, somo automaticamente a duração de serviços combinados (como cílios + sobrancelha) e envio lembretes para zerar faltas. Quer ativar 7 dias grátis sem cartão em iterumstudio.app?",
      detectedNiche: "BEAUTY",
      stage: "INVITE_TRIAL",
    };
  }
  if (detected === "EDUCATION") {
    return {
      reply:
        "Ótimo! Para professores, eu organizo horários, bloqueio cancelamentos fora da sua antecedência mínima e gerencio pacotes/reposições sem você parar a aula. Quer testar 7 dias grátis sem cartão em iterumstudio.app?",
      detectedNiche: "EDUCATION",
      stage: "INVITE_TRIAL",
    };
  }
  if (detected === "HEALTH") {
    return {
      reply:
        "Entendi! Para Saúde, eu acolho seus pacientes com discrição (LGPD), organizo sessões recorrentes semanais e envio lembretes automáticos enquanto você está em atendimento. Você pode testar 7 dias grátis sem cartão em iterumstudio.app.",
      detectedNiche: "HEALTH",
      stage: "INVITE_TRIAL",
    };
  }

  return {
    reply:
      "Oi! Eu sou a Sofia, do Iterum Studio. Eu atendo e agendo seus clientes no WhatsApp 24/7 para você não perder horários enquanto trabalha. Você atua com Beleza, Educação/Aulas ou Saúde?",
    detectedNiche: null,
    stage: "QUALIFY",
  };
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const rate = checkRateLimit(`demo:sofia:${ip}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Muitas mensagens em sequência. Aguarde alguns segundos." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  try {
    const body = (await req.json()) as SofiaDemoBody;
    const message = (body.message ?? "").trim().slice(0, 600);
    if (!message) {
      return NextResponse.json({ error: "Mensagem vazia." }, { status: 400 });
    }

    const originNiche =
      body.originNiche && VALID_NICHES.has(body.originNiche) ? body.originNiche : undefined;
    const channel = body.channel === "whatsapp" ? "whatsapp" : "web";
    const history = Array.isArray(body.history) ? body.history : [];

    const systemPrompt = buildSofiaCommercialDemoPrompt({ originNiche, channel });
    const aiResult = await runStructuredChatWithFallback<SofiaDemoPayload>({
      systemPrompt,
      history,
      message,
      assistantLabel: "Sofia",
    });

    if (aiResult?.data?.reply) {
      return NextResponse.json({
        reply: aiResult.data.reply,
        detectedNiche: aiResult.data.detectedNiche ?? originNiche ?? null,
        stage: aiResult.data.stage ?? "DEMO_EXPERIENCE",
        mode: aiResult.mode,
      });
    }

    return NextResponse.json({
      ...runCommercialFallback(message, originNiche),
      mode: "fallback",
    });
  } catch (error) {
    console.error("Erro no /api/demo/sofia:", error);
    return NextResponse.json(
      {
        ...runCommercialFallback("", undefined),
        mode: "fallback",
      },
      { status: 200 }
    );
  }
}
