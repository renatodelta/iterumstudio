"use client";

import React, { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { NICHE_PRESETS, NichePreset } from "@/lib/presets/niches";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface BookedSlotInfo {
  slot: string;
  serviceName: string;
  customerName: string;
}

export function InteractiveShowroom() {
  const [selectedPreset, setSelectedPreset] = useState<NichePreset>(
    NICHE_PRESETS[0]
  );
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: NICHE_PRESETS[0].initialGreeting },
  ]);
  const [bookedSlots, setBookedSlots] = useState<Record<string, BookedSlotInfo>>({});
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSelectNiche(preset: NichePreset) {
    setSelectedPreset(preset);
    setMessages([{ role: "assistant", content: preset.initialGreeting }]);
    setBookedSlots({});
    setInput("");
  }

  function handleResetDemo() {
    setMessages([{ role: "assistant", content: selectedPreset.initialGreeting }]);
    setBookedSlots({});
    setInput("");
  }

  async function sendMessage(textToSend?: string) {
    const text = (textToSend ?? input).trim();
    if (!text || loading) return;

    const updatedMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: text },
    ];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/demo/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nicheId: selectedPreset.id,
          message: text,
          history: updatedMessages,
          bookedSlots: Object.keys(bookedSlots),
        }),
      });

      const data = await res.json();

      if (data.action === "BOOK" && data.slot) {
        setBookedSlots((prev) => ({
          ...prev,
          [data.slot]: {
            slot: data.slot,
            serviceName: data.serviceName ?? selectedPreset.services[0].name,
            customerName:
              data.customerName ?? `${selectedPreset.clientLabel} Demo`,
          },
        }));
      } else if (data.action === "CANCEL" && data.slot) {
        setBookedSlots((prev) => {
          const copy = { ...prev };
          delete copy[data.slot];
          return copy;
        });
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ??
            "Não consegui processar agora. Pode tentar novamente?",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Erro de conexão no simulador. Tente novamente em instantes.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Seletor de Nicho — estilo limpo com destaque #009975 */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#E3EAE8] bg-white p-2.5 shadow-sm">
        <span className="px-2.5 text-xs font-bold uppercase tracking-wider text-[#5A6665]">
          Segmento:
        </span>
        {NICHE_PRESETS.map((preset) => {
          const active = preset.id === selectedPreset.id;
          return (
            <button
              key={preset.id}
              onClick={() => handleSelectNiche(preset)}
              className={`rounded-md px-4 py-2 text-xs font-bold uppercase tracking-wide transition ${
                active
                  ? "bg-[#009975] text-white shadow-sm"
                  : "bg-[#F6F9F8] text-[#5A6665] hover:bg-[#E6F5F1] hover:text-[#007D5F]"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Grid: Mockup Escuro do WhatsApp + Agenda Branca Editorial */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Simulador WhatsApp em moldura escura estilo Dual Mock Up */}
        <div className="flex flex-col overflow-hidden rounded-2xl border-2 border-[#0E1314] bg-[#0E1314] shadow-[0_24px_60px_-15px_rgba(14,19,20,0.22)] lg:col-span-6">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#141B1D] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#009975]/20 text-[#00C896]">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  {selectedPreset.businessName}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-[#00C896]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00C896]" />
                  {selectedPreset.assistantName} • Atendente Virtual Online
                </p>
              </div>
            </div>
            <button
              onClick={handleResetDemo}
              title="Reiniciar conversa"
              className="flex items-center gap-1.5 rounded-md border border-white/15 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-[#009975] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Resetar
            </button>
          </div>

          {/* Mensagens */}
          <div className="flex h-[340px] flex-col gap-3 overflow-y-auto bg-[radial-gradient(circle_at_top,_rgba(0,153,117,0.12),_transparent_65%)] p-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "self-end rounded-br-sm bg-[#009975] font-medium text-white"
                    : "self-start rounded-bl-sm border border-white/10 bg-[#182022] text-zinc-100"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="self-start rounded-2xl rounded-bl-sm border border-white/10 bg-[#182022] px-3.5 py-2 text-xs text-zinc-400">
                {selectedPreset.assistantName} está digitando...
              </div>
            )}
          </div>

          {/* Sugestões rápidas */}
          <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#141B1D]/70 px-3 py-2.5">
            {selectedPreset.suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                disabled={loading}
                className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-zinc-200 transition hover:border-[#009975] hover:bg-[#009975]/20 hover:text-white disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-[#141B1D] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Converse como um ${selectedPreset.clientLabel.toLowerCase()}...`}
              className="flex-1 rounded-lg border border-white/15 bg-[#0E1314] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#009975]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#009975] text-white transition hover:bg-[#007D5F] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Agenda em Tempo Real + Ficha Técnica (Cards brancos com acento teal) */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="relative rounded-2xl border border-[#E3EAE8] bg-white p-6 shadow-sm">
            <span className="absolute right-0 top-6 h-8 w-1 rounded-l-full bg-[#009975]" />
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E6F5F1] text-[#009975]">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#11181C]">
                    Agenda em Tempo Real — {selectedPreset.professionalName}
                  </h3>
                  <p className="text-xs text-[#5A6665]">
                    {selectedPreset.professionalRole}
                  </p>
                </div>
              </div>
              <span className="rounded-sm bg-[#E6F5F1] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#007D5F]">
                Sincronizada
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {selectedPreset.sampleSlots.map((slot) => {
                const booked = bookedSlots[slot];
                return (
                  <div
                    key={slot}
                    className={`rounded-xl border p-3 transition ${
                      booked
                        ? "border-[#009975] bg-[#E6F5F1]/80"
                        : "border-[#E3EAE8] bg-[#F6F9F8]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-sm font-bold text-[#11181C]">
                        <Clock
                          className={`h-3.5 w-3.5 ${
                            booked ? "text-[#009975]" : "text-[#5A6665]"
                          }`}
                        />
                        {slot}
                      </span>
                      {booked ? (
                        <CheckCircle2 className="h-4 w-4 text-[#009975]" />
                      ) : (
                        <span className="text-[11px] font-medium text-[#5A6665]">
                          Livre
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1.5 truncate text-xs ${
                        booked
                          ? "font-semibold text-[#007D5F]"
                          : "text-[#5A6665]"
                      }`}
                    >
                      {booked ? booked.serviceName : "Disponível"}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card de Configuração White-label */}
          <div className="relative rounded-2xl border border-[#E3EAE8] bg-white p-6 shadow-sm">
            <span className="absolute right-0 top-6 h-8 w-1 rounded-l-full bg-[#009975]" />
            <div className="mb-3.5 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#009975]" />
              <h3 className="text-sm font-bold text-[#11181C]">
                O que é formatado para este nicho
              </h3>
            </div>

            <div className="space-y-3.5 text-xs text-[#5A6665]">
              <div>
                <span className="font-semibold uppercase tracking-wider text-[#5A6665]">
                  Serviços & Duração
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedPreset.services.map((s) => (
                    <span
                      key={s.id}
                      className="rounded-md border border-[#E3EAE8] bg-[#F6F9F8] px-2.5 py-1.5 font-medium text-[#11181C]"
                    >
                      {s.name} • {s.durationMinutes}m ({s.priceLabel})
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl border border-[#E3EAE8] bg-[#F6F9F8] p-3">
                  <p className="text-[11px] text-[#5A6665]">
                    Chamamos o cliente de
                  </p>
                  <p className="mt-0.5 font-bold text-[#11181C]">
                    {selectedPreset.clientLabel}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E3EAE8] bg-[#F6F9F8] p-3">
                  <p className="text-[11px] text-[#5A6665]">
                    Regra de cancelamento
                  </p>
                  <p className="mt-0.5 font-bold text-[#11181C]">
                    Mín. {selectedPreset.minCancelHours}h antes
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-[#009975]/25 bg-[#E6F5F1] p-3.5 text-[#005C46]">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#009975]" />
                <p className="leading-relaxed">
                  <strong>100% White-label:</strong> quando você contrata o{" "}
                  <strong>Iterum Studio</strong>, seu cliente final conversa no
                  seu WhatsApp com o nome da <strong>sua empresa</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
