"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarClock, HeartHandshake, Lock, ShieldCheck } from "lucide-react";
import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";

const WEEKLY_SLOTS = [
  { id: "ter-14", label: "Terças • 14:00", dates: ["10/12", "17/12", "24/12", "31/12"] },
  { id: "qui-18", label: "Quintas • 18:00", dates: ["12/12", "19/12", "26/12", "02/01"] },
];

export function SaudeLanding() {
  const [slotId, setSlotId] = useState<string>("ter-14");
  const current = WEEKLY_SLOTS.find((s) => s.id === slotId) ?? WEEKLY_SLOTS[0];

  return (
    <main className="min-h-screen bg-[#F3F7F5] text-[#112A24]">
      {/* Header Sereno & Clínico */}
      <header className="sticky top-0 z-30 border-b border-[#D7E4DD] bg-[#F3F7F5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F766E] text-xs font-extrabold text-white">
              IS
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-[#112A24]">
                Iterum Studio
              </span>
              <span className="ml-2 text-xs font-medium text-[#476B62]">
                • Consultórios & Saúde
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#simulador-saude"
              className="hidden text-sm font-medium text-[#3B5B53] transition hover:text-[#112A24] sm:inline-block"
            >
              Ver atendimento
            </a>
            <Link
              href="/plano"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F766E] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0D5E58]"
            >
              Testar 7 dias grátis
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Centralizado com Foco em Acolhimento & Sigilo */}
      <section className="mx-auto max-w-4xl px-4 pb-12 pt-14 text-center sm:px-6 sm:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE0D6] bg-[#E3F1EC] px-4 py-1.5 text-xs font-semibold text-[#0F766E]">
          <ShieldCheck className="h-4 w-4" />
          Psicologia, Terapia, Nutrição & Fonoaudiologia • Postura LGPD
        </span>

        <h1 className="mt-6 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#112A24] sm:text-5xl">
          Atendimento acolhedor no WhatsApp enquanto você está em sessão.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#3B5B53] sm:text-lg">
          A Sofia acolhe novos pacientes com calma, reserva horários fixos semanais e envia
          lembretes discretos — sem nunca solicitar nem expor detalhes clínicos sensíveis.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/plano"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F766E] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0D5E58] sm:w-auto"
          >
            Começar teste grátis (7 dias)
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#simulador-saude"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C3D8CF] bg-white px-7 py-3.5 text-sm font-semibold text-[#112A24] transition hover:border-[#0F766E] sm:w-auto"
          >
            Testar conversa acolhedora
          </a>
        </div>

        {/* Cartão Interativo de Série Semanal */}
        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-[#D4E3DC] bg-white p-6 text-left shadow-lg shadow-[#112A24]/5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EBF2EE] pb-3.5">
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              <CalendarClock className="h-4 w-4" />
              Reserva Recorrente Semanal
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E3F1EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">
              <Lock className="h-3 w-3" />
              Sigilo preservado
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {WEEKLY_SLOTS.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => setSlotId(slot.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  slot.id === slotId
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#D4E3DC] bg-[#F3F7F5] text-[#3B5B53] hover:border-[#0F766E]"
                }`}
              >
                {slot.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {current.dates.map((date, idx) => (
              <div
                key={date}
                className="rounded-2xl border border-[#E3ECE7] bg-[#F8FBFA] px-3 py-3 text-center"
              >
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5C7D74]">
                  Sessão {idx + 1}
                </p>
                <p className="tabular-nums mt-0.5 text-sm font-bold text-[#0F766E]">
                  {date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pilares de Confiança Clínica */}
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Postura LGPD desde o primeiro oi",
              desc: "A Sofia é instruída a nunca pedir diagnósticos, sintomas detalhados ou relatos clínicos no chat.",
            },
            {
              icon: CalendarClock,
              title: "Horário fixo semanal",
              desc: "Para pacientes em acompanhamento contínuo, a reserva recorrente garante o mesmo dia e horário.",
            },
            {
              icon: HeartHandshake,
              title: "Lembretes discretos e humanos",
              desc: "Confirmações respeitosas que reduzem faltas sem parecer mensagem automática fria.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-[#D4E3DC] bg-white p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E3F1EC] text-[#0F766E]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-[#112A24]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#3B5B53]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Exemplo de Diálogo Discreto */}
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="rounded-3xl border border-[#D4E3DC] bg-white p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
            Exemplo real de postura no WhatsApp
          </p>
          <div className="mt-4 space-y-3 text-sm">
            <div className="ml-auto max-w-md rounded-2xl rounded-br-sm bg-[#E3F1EC] px-4 py-3 text-[#112A24]">
              &ldquo;Oi, gostaria de agendar uma primeira sessão de psicoterapia. Preciso contar o motivo aqui?&rdquo;
            </div>
            <div className="max-w-lg rounded-2xl rounded-bl-sm border border-[#D4E3DC] bg-[#F8FBFA] px-4 py-3 text-[#26423B]">
              &ldquo;Olá! Não precisa compartilhar detalhes por aqui — cuidamos da sua privacidade.
              Para agendar, basta seu nome e a preferência de atendimento (online ou presencial).
              Tenho horário livre quinta-feira às 15:00, funciona para você?&rdquo;
            </div>
          </div>
        </div>
      </section>

      {/* Simulador Ao Vivo */}
      <section
        id="simulador-saude"
        className="mt-8 bg-[#0D1E1A] px-4 py-16 text-white sm:px-6"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-300">
              Simulação em Tempo Real
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Experimente o atendimento da Sofia no consultório
            </h2>
            <p className="mt-2 text-sm text-teal-100/75">
              Veja na prática o tom acolhedor e discreto com seus pacientes.
            </p>
          </div>

          <InteractiveShowroom defaultNicheId="saude" lockNiche />

          <div className="mt-12 text-center">
            <Link
              href="/plano"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F766E] px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#149187]"
            >
              Iniciar 7 dias grátis sem cartão
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
