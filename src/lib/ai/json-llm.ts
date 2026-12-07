import { GoogleGenerativeAI } from "@google/generative-ai";
import { trimConversationHistory } from "@/lib/ai/prompt-builder";

export interface LlmChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface LlmJsonResult<T> {
  data: T;
  mode: "openai" | "gemini";
}

function parseAiJson<T>(rawText: string): T {
  const cleaned = rawText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  return JSON.parse(cleaned) as T;
}

/**
 * Executa uma chamada JSON com janela máxima de 8 mensagens (controle de custo)
 * tentando OpenAI (principal) e Google Gemini (fallback).
 */
export async function runStructuredChatWithFallback<T>(params: {
  systemPrompt: string;
  history: readonly LlmChatMessage[];
  message: string;
  assistantLabel?: string;
}): Promise<LlmJsonResult<T> | null> {
  const trimmedHistory = trimConversationHistory(params.history, 8);

  const openAiKey = process.env.OPENAI_API_KEY;
  if (openAiKey) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.4,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: params.systemPrompt },
            ...trimmedHistory.map((m) => ({ role: m.role, content: m.content })),
            { role: "user", content: params.message },
          ],
        }),
        signal: controller.signal,
      });

      if (res.ok) {
        const json = (await res.json()) as {
          choices?: Array<{ message?: { content?: string | null } }>;
        };
        const rawText = json.choices?.[0]?.message?.content?.trim();
        if (rawText) {
          return { data: parseAiJson<T>(rawText), mode: "openai" };
        }
      } else {
        console.error("Erro na OpenAI:", res.status);
      }
    } catch (error) {
      console.error("Erro/timeout na OpenAI:", error);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    try {
      const genAI = new GoogleGenerativeAI(geminiKey);
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        systemInstruction: params.systemPrompt,
      });

      const assistantLabel = params.assistantLabel ?? "Sofia";
      const historyText = trimmedHistory
        .map((m) => `${m.role === "user" ? "Cliente" : assistantLabel}: ${m.content}`)
        .join("\n");

      const prompt = historyText
        ? `Histórico recente:\n${historyText}\n\nNova mensagem: ${params.message}`
        : `Mensagem: ${params.message}`;

      const result = await Promise.race([
        model.generateContent(prompt, { signal: controller.signal }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("Gemini timeout (8s)")), 8000)
        ),
      ]);

      const rawText = result.response.text().trim();
      if (rawText) {
        return { data: parseAiJson<T>(rawText), mode: "gemini" };
      }
    } catch (error) {
      console.error("Erro/timeout no Gemini:", error);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  return null;
}
