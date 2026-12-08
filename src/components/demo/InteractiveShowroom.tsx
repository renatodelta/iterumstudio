"use client";

import React, { useEffect, useRef, useState } from "react";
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

export function InteractiveShowroom({
  defaultNicheId = "beleza",
  lockNiche = false,
}: {
  defaultNicheId?: string;
  lockNiche?: boolean;
} = {}) {
  const initialPreset =
    NICHE_PRESETS.find((p) => p.id === defaultNicheId) ?? NICHE_PRESETS[0];
  const [selectedPreset, setSelectedPreset] = useState<NichePreset>(initialPreset);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: initialPreset.initialGreeting },
  ]);
  const [bookedSlots, setBookedSlots] = useState<Record<string, BookedSlotInfo>>({});
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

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
      {/* Seletor de Nicho (oculto quando lockNiche = true nas LPs dedicadas) */}
      {!lockNiche && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {NICHE_PRESETS.map((preset) => {
            const active = preset.id === selectedPreset.id;
            return (
              <button
                key={preset.id}
                onClick={() => handleSelectNiche(preset)}
                className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition ${
                  active
                    ? "bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white shadow-lg shadow-[#F97316]/25"
                    : "border border-white/15 bg-white/[0.05] text-zinc-300 backdrop-blur hover:border-white/30 hover:text-white"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Grid Glassmórfico: Simulador + Agenda */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Simulador WhatsApp */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] shadow-2xl backdrop-blur-xl lg:col-span-6">
          <div className="flex items-center justify-between border-b border-white/10 bg-black/35 px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED]/30 to-[#2563EB]/30 text-[#C084FC]">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  {selectedPreset.businessName}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-[#FB923C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                  {selectedPreset.assistantName} • Atendente Virtual Online
                </p>
              </div>
            </div>
            <button
              onClick={handleResetDemo}
              title="Reiniciar conversa"
              className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Resetar
            </button>
          </div>

          {/* Mensagens */}
          <div
            ref={messagesContainerRef}
            className="flex h-[340px] flex-col gap-3 overflow-y-auto p-4 [scrollbar-color:rgba(255,255,255,0.22)_transparent] [scrollbar-width:thin]"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "self-end rounded-br-sm bg-gradient-to-r from-[#F97316] to-[#EA580C] font-medium text-white"
                    : "self-start rounded-bl-sm border border-white/10 bg-[#0D1120]/90 text-zinc-100"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="self-start rounded-2xl rounded-bl-sm border border-white/10 bg-[#0D1120]/90 px-3.5 py-2 text-xs text-zinc-400">
                {selectedPreset.assistantName} está digitando...
              </div>
            )}
          </div>

          {/* Sugestões rápidas */}
          <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-black/25 px-3 py-2.5">
            {selectedPreset.suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                disabled={loading}
                className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-zinc-200 transition hover:border-[#F97316]/60 hover:text-[#FB923C] disabled:opacity-50"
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
            className="flex items-center gap-2 border-t border-white/10 bg-black/35 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Converse como um ${selectedPreset.clientLabel.toLowerCase()}...`}
              className="flex-1 rounded-xl border border-white/15 bg-[#080B18]/80 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#F97316]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white transition hover:brightness-110 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Agenda em Tempo Real + Ficha Técnica */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-5 w-5 text-[#60A5FA]" />
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Agenda em Tempo Real — {selectedPreset.professionalName}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {selectedPreset.professionalRole}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#F97316]/40 bg-[#F97316]/15 px-2.5 py-1 text-xs font-semibold text-[#FB923C]">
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
                        ? "border-[#F97316]/60 bg-[#F97316]/15"
                        : "border-white/10 bg-black/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-sm font-bold text-white">
                        <Clock
                          className={`h-3.5 w-3.5 ${
                            booked ? "text-[#FB923C]" : "text-zinc-500"
                          }`}
                        />
                        {slot}
                      </span>
                      {booked ? (
                        <CheckCircle2 className="h-4 w-4 text-[#FB923C]" />
                      ) : (
                        <span className="text-[11px] text-zinc-500">Livre</span>
                      )}
                    </div>
                    <p
                      className={`mt-1.5 truncate text-xs ${
                        booked ? "font-semibold text-[#FDBA74]" : "text-zinc-400"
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
          <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-xl">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#C084FC]" />
              <h3 className="text-sm font-bold text-white">
                O que é formatado para este nicho
              </h3>
            </div>

            <div className="space-y-3 text-xs text-zinc-300">
              <div>
                <span className="text-zinc-400">Serviços &amp; Duração:</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedPreset.services.map((s) => (
                    <span
                      key={s.id}
                      className="rounded-lg border border-white/10 bg-black/30 px-2.5 py-1 text-zinc-200"
                    >
                      {s.name} • {s.durationMinutes}m ({s.priceLabel})
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <p className="text-zinc-400">Chamamos o cliente de</p>
                  <p className="mt-0.5 font-semibold text-white">
                    {selectedPreset.clientLabel}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <p className="text-zinc-400">Regra de cancelamento</p>
                  <p className="mt-0.5 font-semibold text-white">
                    Mín. {selectedPreset.minCancelHours}h antes
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-[#7C3AED]/35 bg-[#7C3AED]/15 p-3 text-zinc-200">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C084FC]" />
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
