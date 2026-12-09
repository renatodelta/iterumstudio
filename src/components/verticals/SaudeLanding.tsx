"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  HeartPulse,
  Lock,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";
import { MetaViewContent } from "@/components/analytics/MetaViewContent";

const WEEKLY_SLOTS = [
  { id: "ter-14", label: "Terças • 14:00", dates: ["10/12", "17/12", "24/12", "31/12"] },
  { id: "qui-18", label: "Quintas • 18:00", dates: ["12/12", "19/12", "26/12", "02/01"] },
];

export function SaudeLanding() {
  const [slotId, setSlotId] = useState<string>("ter-14");
  const current = WEEKLY_SLOTS.find((s) => s.id === slotId) ?? WEEKLY_SLOTS[0];

  return (
    <main className="min-h-screen bg-white text-[#0D2B22]">
      <MetaViewContent niche="HEALTH" label="Saúde Autônoma" />
      {/* Navbar Clínica Limpa */}
      <header className="sticky top-0 z-30 border-b border-[#DCECE5] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E3F5EE] text-[#0E7452]">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-extrabold leading-tight text-[#0D2B22]">
                Sofia • Saúde &amp; Consultórios
              </span>
              <span className="block text-[11px] text-[#4C7A6B]">
                por Iterum Studio
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#355E50] md:flex">
            <a href="#inicio" className="hover:text-[#0E7452]">
              Início
            </a>
            <a href="#recorrencia" className="hover:text-[#0E7452]">
              Recorrência
            </a>
            <a href="#pilares" className="hover:text-[#0E7452]">
              Sigilo &amp; LGPD
            </a>
            <a href="#simulador-saude" className="hover:text-[#0E7452]">
              Simulador
            </a>
          </nav>

          <Link
            href="/cadastro?nicho=saude"
            className="rounded-full bg-[#0E7452] px-5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#095C40]"
          >
            Testar 7 dias grátis
          </Link>
        </div>
      </header>

      {/* Hero Clínico Menta-Claro + Foto */}
      <section
        id="inicio"
        className="bg-gradient-to-r from-[#EFF8F4] via-[#F6FBF9] to-[#EFF8F4]"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-12 lg:pb-24 lg:pt-14">
          <div className="lg:col-span-6">
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0D2B22] sm:text-5xl">
              Sua agenda em boas mãos
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#355E50] sm:text-lg">
              Acolhimento, sigilo clínico e horários recorrentes semanais no WhatsApp enquanto
              você atende seus pacientes com tranquilidade.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/cadastro?nicho=saude"
                className="inline-flex items-center gap-2 rounded-full bg-[#0E7452] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#0E7452]/20 transition hover:bg-[#095C40]"
              >
                Testar 7 dias grátis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#simulador-saude"
                className="inline-flex items-center gap-2 rounded-full border border-[#BBDCD0] bg-white px-6 py-3.5 text-sm font-semibold text-[#0D2B22] transition hover:border-[#0E7452]"
              >
                Simular atendimento
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#DCECE5] bg-white shadow-xl shadow-[#0E7452]/10">
              <img
                src="/images/verticals/saude-hero.jpg"
                alt="Atendimento acolhedor para consultórios e saúde"
                className="h-[280px] w-full object-cover object-center sm:h-[360px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Cards Flutuantes Menta */}
      <section className="relative z-20 mx-auto -mt-12 max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            { icon: CalendarClock, label: "Sessões Recorrentes" },
            { icon: ShieldCheck, label: "Postura LGPD" },
            { icon: Users, label: "Lembretes Discretos" },
            { icon: HeartPulse, label: "Tom Acolhedor" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-2xl border border-[#D4EAE0] bg-[#E8F5EF] px-4 py-5 text-center shadow-lg shadow-[#0E7452]/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0E7452]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-xs font-bold text-[#0D2B22] sm:text-sm">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Seção Split: Recorrência à Esquerda + Proposta à Direita */}
      <section id="recorrencia" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#DCECE5] bg-[#F6FBF9] p-6 shadow-lg shadow-[#0E7452]/5 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#DCECE5] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0E7452]">
                Reserva Recorrente Semanal
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E3F5EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#0E7452]">
                <Lock className="h-3 w-3" />
                Sigilo LGPD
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
                      ? "border-[#0E7452] bg-[#0E7452] text-white"
                      : "border-[#CFE4DB] bg-white text-[#355E50] hover:border-[#0E7452]"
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
                  className="rounded-2xl border border-[#DCECE5] bg-white px-3 py-3 text-center"
                >
                  <p className="text-[10px] font-semibold uppercase text-[#4C7A6B]">
                    Sessão {idx + 1}
                  </p>
                  <p className="tabular-nums mt-0.5 text-sm font-bold text-[#0E7452]">
                    {date}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0D2B22] sm:text-4xl">
              Mais tempo para seus pacientes, menos ruído na recepção
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#355E50]">
              A Sofia acolhe o paciente com respeito, evita perguntar diagnósticos ou queixas
              sensíveis e organiza horários semanais fixos em segundos.
            </p>
            <div className="mt-6">
              <Link
                href="/cadastro?nicho=saude"
                className="inline-flex items-center gap-2 rounded-full bg-[#0E7452] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#095C40]"
              >
                Conhecer planos para consultório
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 3 Cards (estilo "Dicas de Saúde") */}
      <section id="pilares" className="bg-[#EFF8F4] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-[#0D2B22]">
              Cuidado em cada detalhe
            </h2>
            <p className="mt-1 text-sm text-[#4C7A6B]">
              Estrutura pensada para psicólogos, terapeutas e clínicas autônomas
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Privacidade & LGPD",
                desc: "Nunca solicita nem repete relatos clínicos sensíveis durante a triagem no WhatsApp.",
              },
              {
                title: "Horários Fixos Semanais",
                desc: "Ideal para acompanhamento contínuo com reserva recorrente automática.",
              },
              {
                title: "Lembretes Respeitosos",
                desc: "Confirmações discretas que diminuem faltas sem parecer cobrança automática.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-[#DCECE5] bg-white p-6 shadow-sm"
              >
                <h3 className="text-base font-bold text-[#0D2B22]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#355E50]">
                  {card.desc}
                </p>
                <a
                  href="#simulador-saude"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0E7452] hover:underline"
                >
                  Testar na prática <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simulador Ao Vivo */}
      <section
        id="simulador-saude"
        className="bg-[#0A221B] px-4 py-14 text-white sm:px-6"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Converse com a Sofia agora
            </h2>
            <p className="mt-1 text-sm text-emerald-100/75">
              Simulação real com tom acolhedor e discreto para saúde
            </p>
          </div>
          <InteractiveShowroom defaultNicheId="saude" lockNiche />
        </div>
      </section>

      {/* Faixa CTA Verde-Esmeralda + Footer Claro */}
      <section className="bg-[#0E7452] px-4 py-8 text-white sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <HeartPulse className="h-8 w-8 text-emerald-200" />
            <div>
              <p className="text-lg font-extrabold">Organize sua agenda hoje mesmo!</p>
              <p className="text-xs text-emerald-100">
                7 dias grátis sem cartão de crédito • Iterum Studio
              </p>
            </div>
          </div>
          <Link
            href="/cadastro?nicho=saude"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#0E7452] shadow-md transition hover:bg-emerald-50"
          >
            <MessageCircle className="h-4 w-4" />
            Começar teste grátis
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#DCECE5] bg-white px-4 py-6 text-center text-xs text-[#4C7A6B] sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <span>© {new Date().getFullYear()} Iterum Studio • Sofia para Saúde &amp; Consultórios</span>
          <Link href="/termos" className="underline-offset-2 hover:text-[#0E7452] hover:underline">
            Termos de Uso
          </Link>
          <Link href="/privacidade" className="underline-offset-2 hover:text-[#0E7452] hover:underline">
            Privacidade (LGPD)
          </Link>
        </div>
      </footer>
    </main>
  );
}
