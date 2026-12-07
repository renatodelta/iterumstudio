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
      <div className="flex flex-wrap items-center justify-center gap-2">
        {NICHE_PRESETS.map((preset) => {
          const active = preset.id === selectedPreset.id;
          return (
            <button
              key={preset.id}
              onClick={() => handleSelectNiche(preset)}
              className={`rounded-sm px-4 py-2 text-xs font-bold uppercase tracking-widest transition ${
                active
                  ? "bg-[#D4A85C] text-[#090807] shadow-md shadow-[#D4A85C]/15"
                  : "border border-[#D4A85C]/25 bg-[#12100E] text-[#B5ABA0] hover:border-[#D4A85C]/60 hover:text-[#F7F3EC]"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Grid: Simulador WhatsApp + Agenda em Tempo Real */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Simulador WhatsApp */}
        <div className="flex flex-col overflow-hidden rounded-xl border border-[#D4A85C]/25 bg-[#12100E] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] lg:col-span-6">
          <div className="flex items-center justify-between border-b border-[#D4A85C]/15 bg-[#0D0B09] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A85C]/30 bg-[#D4A85C]/15 text-[#D4A85C]">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-serif)] text-sm font-semibold text-[#F7F3EC]">
                  {selectedPreset.businessName}
                </p>
                <p className="text-xs text-[#D4A85C]">
                  {selectedPreset.assistantName} • Atendente Virtual Online
                </p>
              </div>
            </div>
            <button
              onClick={handleResetDemo}
              title="Reiniciar conversa"
              className="flex items-center gap-1.5 rounded-sm border border-[#D4A85C]/25 px-2.5 py-1.5 text-xs text-[#B5ABA0] transition hover:border-[#D4A85C] hover:text-[#F7F3EC]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Resetar
            </button>
          </div>

          {/* Mensagens */}
          <div className="flex h-[340px] flex-col gap-3 overflow-y-auto bg-[radial-gradient(circle_at_top,_rgba(212,168,92,0.08),_transparent_65%)] p-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "self-end rounded-br-sm bg-[#D4A85C] font-medium text-[#090807]"
                    : "self-start rounded-bl-sm border border-[#D4A85C]/20 bg-[#1A1612] text-[#F7F3EC]"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="self-start rounded-2xl rounded-bl-sm border border-[#D4A85C]/20 bg-[#1A1612] px-3.5 py-2 text-xs text-[#D4A85C]">
                {selectedPreset.assistantName} está digitando...
              </div>
            )}
          </div>

          {/* Sugestões rápidas */}
          <div className="flex flex-wrap gap-1.5 border-t border-[#D4A85C]/15 bg-[#0D0B09]/70 px-3 py-2.5">
            {selectedPreset.suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                disabled={loading}
                className="rounded-sm border border-[#D4A85C]/20 bg-[#171411] px-2.5 py-1 text-xs text-[#B5ABA0] transition hover:border-[#D4A85C] hover:text-[#E5C17B] disabled:opacity-50"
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
            className="flex items-center gap-2 border-t border-[#D4A85C]/15 bg-[#0D0B09] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Converse como um ${selectedPreset.clientLabel.toLowerCase()}...`}
              className="flex-1 rounded-sm border border-[#D4A85C]/20 bg-[#171411] px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder-[#7C7267] outline-none focus:border-[#D4A85C]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#D4A85C] text-[#090807] transition hover:bg-[#E5C17B] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Agenda em Tempo Real + Ficha Técnica */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="rounded-xl border border-[#D4A85C]/25 bg-[#12100E] p-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-5 w-5 text-[#D4A85C]" />
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] text-base font-semibold text-[#F7F3EC]">
                    Agenda em Tempo Real — {selectedPreset.professionalName}
                  </h3>
                  <p className="text-xs text-[#B5ABA0]">
                    {selectedPreset.professionalRole}
                  </p>
                </div>
              </div>
              <span className="rounded-sm border border-[#D4A85C]/30 bg-[#D4A85C]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#D4A85C]">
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
                        ? "border-[#D4A85C] bg-[#D4A85C]/15"
                        : "border-[#D4A85C]/15 bg-[#0D0B09]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-[#F7F3EC]">
                        <Clock
                          className={`h-3.5 w-3.5 ${
                            booked ? "text-[#D4A85C]" : "text-[#7C7267]"
                          }`}
                        />
                        {slot}
                      </span>
                      {booked ? (
                        <CheckCircle2 className="h-4 w-4 text-[#D4A85C]" />
                      ) : (
                        <span className="text-[11px] text-[#7C7267]">Livre</span>
                      )}
                    </div>
                    <p
                      className={`mt-1.5 truncate text-xs ${
                        booked ? "font-medium text-[#E5C17B]" : "text-[#B5ABA0]"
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
          <div className="rounded-xl border border-[#D4A85C]/25 bg-[#12100E] p-5">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#D4A85C]" />
              <h3 className="font-[family-name:var(--font-serif)] text-base font-semibold text-[#F7F3EC]">
                O que é formatado para este nicho
              </h3>
            </div>

            <div className="space-y-3 text-xs text-[#B5ABA0]">
              <div>
                <span className="uppercase tracking-wider text-[#7C7267]">
                  Serviços &amp; Duração:
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedPreset.services.map((s) => (
                    <span
                      key={s.id}
                      className="rounded-sm border border-[#D4A85C]/20 bg-[#0D0B09] px-2.5 py-1 text-[#F7F3EC]"
                    >
                      {s.name} • {s.durationMinutes}m ({s.priceLabel})
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-lg border border-[#D4A85C]/15 bg-[#0D0B09] p-3">
                  <p className="text-[#7C7267]">Chamamos o cliente de</p>
                  <p className="mt-0.5 font-semibold text-[#F7F3EC]">
                    {selectedPreset.clientLabel}
                  </p>
                </div>
                <div className="rounded-lg border border-[#D4A85C]/15 bg-[#0D0B09] p-3">
                  <p className="text-[#7C7267]">Regra de cancelamento</p>
                  <p className="mt-0.5 font-semibold text-[#F7F3EC]">
                    Mín. {selectedPreset.minCancelHours}h antes
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-[#D4A85C]/25 bg-[#D4A85C]/10 p-3 text-[#E5C17B]">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A85C]" />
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
