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
      {/* Seletor de Nicho */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white p-2.5 shadow-sm">
        <span className="px-2.5 text-xs font-bold uppercase tracking-widest text-[#796F51]">
          Nicho:
        </span>
        {NICHE_PRESETS.map((preset) => {
          const active = preset.id === selectedPreset.id;
          return (
            <button
              key={preset.id}
              onClick={() => handleSelectNiche(preset)}
              className={`rounded-lg px-4 py-2 font-[family-name:var(--font-franklin)] text-xs font-bold uppercase tracking-wider transition ${
                active
                  ? "bg-[#202A34] text-[#DFCD95] shadow-sm"
                  : "bg-[#F5F4F1] text-[#4B535D] hover:bg-[#CAA05C]/15 hover:text-[#202A34]"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Grid: Simulador Dark Slate (#121C27) + Agenda Arquitetônica Branca */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Simulador WhatsApp */}
        <div className="flex flex-col overflow-hidden rounded-xl border border-[#202A34] bg-[#121C27] shadow-lg lg:col-span-6">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#202A34] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#CAA05C]/15 text-[#CAA05C]">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-franklin)] text-sm font-bold text-white">
                  {selectedPreset.businessName}
                </p>
                <p className="text-xs text-[#DFCD95]">
                  {selectedPreset.assistantName} • Atendente Virtual Online
                </p>
              </div>
            </div>
            <button
              onClick={handleResetDemo}
              title="Reiniciar conversa"
              className="flex items-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-1.5 text-xs text-[#CBD1D6] transition hover:border-[#CAA05C] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Resetar
            </button>
          </div>

          {/* Mensagens */}
          <div className="flex h-[340px] flex-col gap-3 overflow-y-auto bg-[radial-gradient(circle_at_top,_rgba(202,160,92,0.1),_transparent_60%)] p-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "self-end rounded-br-sm bg-[#CAA05C] font-medium text-[#121C27]"
                    : "self-start rounded-bl-sm border border-white/10 bg-[#202A34] text-[#F5F4F1]"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="self-start rounded-2xl rounded-bl-sm border border-white/10 bg-[#202A34] px-3.5 py-2 text-xs text-[#DFCD95]">
                {selectedPreset.assistantName} está digitando...
              </div>
            )}
          </div>

          {/* Sugestões rápidas */}
          <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#202A34]/60 px-3 py-2.5">
            {selectedPreset.suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                disabled={loading}
                className="rounded-lg border border-white/15 bg-[#121C27] px-2.5 py-1 text-xs text-[#CBD1D6] transition hover:border-[#CAA05C] hover:text-[#DFCD95] disabled:opacity-50"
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
            className="flex items-center gap-2 border-t border-white/10 bg-[#202A34] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Converse como um ${selectedPreset.clientLabel.toLowerCase()}...`}
              className="flex-1 rounded-lg border border-white/15 bg-[#121C27] px-3.5 py-2.5 text-sm text-white placeholder-[#A6B0BA] outline-none focus:border-[#CAA05C]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#CAA05C] text-[#121C27] transition hover:bg-[#DFCD95] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Agenda em Tempo Real + Ficha Técnica */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F4F1] text-[#796F51]">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-franklin)] text-sm font-bold text-[#202A34]">
                    Agenda em Tempo Real — {selectedPreset.professionalName}
                  </h3>
                  <p className="text-xs text-[#4B535D]">
                    {selectedPreset.professionalRole}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#F5F4F1] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#796F51]">
                Sincronizada
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {selectedPreset.sampleSlots.map((slot) => {
                const booked = bookedSlots[slot];
                return (
                  <div
                    key={slot}
                    className={`rounded-lg border p-3 transition ${
                      booked
                        ? "border-[#CAA05C] bg-[#CAA05C]/10"
                        : "border-[#E5E7EB] bg-[#F7F8F9]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-sm font-bold text-[#202A34]">
                        <Clock
                          className={`h-3.5 w-3.5 ${
                            booked ? "text-[#CAA05C]" : "text-[#A6B0BA]"
                          }`}
                        />
                        {slot}
                      </span>
                      {booked ? (
                        <CheckCircle2 className="h-4 w-4 text-[#CAA05C]" />
                      ) : (
                        <span className="text-[11px] text-[#A6B0BA]">Livre</span>
                      )}
                    </div>
                    <p
                      className={`mt-1.5 truncate text-xs ${
                        booked
                          ? "font-semibold text-[#796F51]"
                          : "text-[#4B535D]"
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
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <div className="mb-3.5 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#CAA05C]" />
              <h3 className="font-[family-name:var(--font-franklin)] text-sm font-bold text-[#202A34]">
                O que é formatado para este nicho
              </h3>
            </div>

            <div className="space-y-3 text-xs text-[#4B535D]">
              <div>
                <span className="font-semibold uppercase tracking-wider text-[#796F51]">
                  Serviços &amp; Duração:
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedPreset.services.map((s) => (
                    <span
                      key={s.id}
                      className="rounded-lg border border-[#E5E7EB] bg-[#F7F8F9] px-2.5 py-1 font-medium text-[#202A34]"
                    >
                      {s.name} • {s.durationMinutes}m ({s.priceLabel})
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F7F8F9] p-3">
                  <p className="text-[#4B535D]">Chamamos o cliente de</p>
                  <p className="mt-0.5 font-bold text-[#202A34]">
                    {selectedPreset.clientLabel}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F7F8F9] p-3">
                  <p className="text-[#4B535D]">Regra de cancelamento</p>
                  <p className="mt-0.5 font-bold text-[#202A34]">
                    Mín. {selectedPreset.minCancelHours}h antes
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-lg border border-[#CAA05C]/30 bg-[#F5F4F1] p-3.5 text-[#202A34]">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#796F51]" />
                <p>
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
