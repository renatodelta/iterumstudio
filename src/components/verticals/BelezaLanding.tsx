"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarHeart,
  Check,
  Clock,
  Flower2,
  MessageCircle,
  Sparkles,
  Star,
} from "lucide-react";
import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";
import { MetaViewContent } from "@/components/analytics/MetaViewContent";

const COMBO_SERVICES = [
  { id: "cilios", name: "Extensão de Cílios Volume Brasileiro", minutes: 90, price: 170 },
  { id: "sobrancelha", name: "Design de Sobrancelha com Henna", minutes: 30, price: 65 },
  { id: "spa-labial", name: "Hidra Gloss Labial", minutes: 25, price: 85 },
];

export function BelezaLanding() {
  const [selected, setSelected] = useState<string[]>(["cilios", "sobrancelha"]);

  function toggleService(id: string) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  }

  const chosen = COMBO_SERVICES.filter((s) => selected.includes(s.id));
  const totalMinutes = chosen.reduce((acc, s) => acc + s.minutes, 0);
  const totalPrice = chosen.reduce((acc, s) => acc + s.price, 0);

  return (
    <main className="min-h-screen bg-[#FFF9FB] text-[#3B1726]">
      <MetaViewContent niche="BEAUTY" label="Beleza & Estética" />
      {/* Navbar Clássica da Referência */}
      <header className="sticky top-0 z-30 border-b border-[#F3DCE4] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCEAF0] text-[#9D174D]">
              <Flower2 className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-extrabold leading-tight text-[#3B1726]">
                Sofia • Beleza &amp; Estética
              </span>
              <span className="block text-[11px] text-[#8B5E70]">
                por Iterum Studio
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#6C4253] md:flex">
            <a href="#inicio" className="hover:text-[#9D174D]">
              Início
            </a>
            <a href="#combos" className="hover:text-[#9D174D]">
              Combos
            </a>
            <a href="#depoimentos" className="hover:text-[#9D174D]">
              Depoimentos
            </a>
            <a href="#simulador-beleza" className="hover:text-[#9D174D]">
              Simulador
            </a>
          </nav>

          <Link
            href="/cadastro?nicho=beleza"
            className="rounded-full bg-[#9D174D] px-5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#831843]"
          >
            Testar 7 dias grátis
          </Link>
        </div>
      </header>

      {/* Hero com Foto Pastel Blush à Direita */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-gradient-to-r from-[#FCEEF3] via-[#FDF5F8] to-[#FCEEF3]"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-12 lg:pb-24 lg:pt-14">
          <div className="relative z-10 lg:col-span-6">
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#3B1726] sm:text-5xl">
              Realce sua agenda, cuidando de cada cliente!
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#6C4253] sm:text-lg">
              A Sofia atende seu WhatsApp 24h, soma a duração de serviços combinados e confirma
              horários enquanto você está com as mãos ocupadas.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/cadastro?nicho=beleza"
                className="inline-flex items-center gap-2 rounded-full bg-[#9D174D] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#9D174D]/25 transition hover:bg-[#831843]"
              >
                Começar 7 dias grátis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#simulador-beleza"
                className="inline-flex items-center gap-2 rounded-full border border-[#E6C2D0] bg-white px-6 py-3.5 text-sm font-semibold text-[#6C4253] transition hover:border-[#9D174D] hover:text-[#9D174D]"
              >
                Testar Sofia ao vivo
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#F3DCE4] bg-white/60 shadow-xl shadow-[#9D174D]/10">
              <img
                src="/images/verticals/beleza-hero.jpg"
                alt="Atendimento para estúdios de beleza e estética"
                className="h-[280px] w-full object-cover object-center sm:h-[360px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Cards Flutuantes Sobrepostos */}
      <section className="relative z-20 mx-auto -mt-12 max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            { icon: Sparkles, label: "Combos Automáticos" },
            { icon: Clock, label: "Atendimento 24h" },
            { icon: CalendarHeart, label: "Menos No-Show" },
            { icon: Flower2, label: "Nome Personalizável" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-2xl border border-[#F3DCE4] bg-white px-4 py-5 text-center shadow-lg shadow-[#9D174D]/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FCEAF0] text-[#9D174D]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-xs font-bold text-[#3B1726] sm:text-sm">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Seção Split: Calculadora à Esquerda + Proposta à Direita */}
      <section id="combos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#F3DCE4] bg-white p-6 shadow-xl shadow-[#9D174D]/5 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9D174D]">
              Simule um Combo de Serviços
            </p>
            <div className="mt-4 space-y-2.5">
              {COMBO_SERVICES.map((svc) => {
                const active = selected.includes(svc.id);
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => toggleService(svc.id)}
                    className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                      active
                        ? "border-[#9D174D] bg-[#FFF2F6] text-[#3B1726]"
                        : "border-[#F3DCE4] bg-[#FFF9FB] text-[#7A5263] hover:border-[#DFB4C5]"
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm font-semibold">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          active
                            ? "border-[#9D174D] bg-[#9D174D] text-white"
                            : "border-[#D8B4C2]"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                      {svc.name}
                    </span>
                    <span className="tabular-nums text-xs font-semibold text-[#8B5E70]">
                      {svc.minutes} min
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#9D174D] px-5 py-4 text-white">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-rose-100">
                  Duração somada
                </p>
                <p className="tabular-nums text-xl font-extrabold">
                  {totalMinutes} minutos
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest text-rose-100">
                  Valor estimado
                </p>
                <p className="tabular-nums text-xl font-extrabold">
                  R$ {totalPrice}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#3B1726] sm:text-4xl">
              Seu estúdio organizado é a nossa prioridade
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6C4253]">
              Quando uma cliente pede cílios e sobrancelha no mesmo dia, a Sofia soma
              automaticamente a duração total, evita encaixes impossíveis e envia o lembrete
              antes do horário.
            </p>
            <div className="mt-6">
              <Link
                href="/cadastro?nicho=beleza"
                className="inline-flex items-center gap-2 rounded-full bg-[#9D174D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#831843]"
              >
                Conhecer planos e testar grátis
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimento Centralizado (estilo referência) */}
      <section
        id="depoimentos"
        className="bg-gradient-to-b from-[#FCEEF3]/60 to-[#FFF9FB] px-4 py-14 sm:px-6"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold text-[#3B1726]">Depoimentos</h2>
          <p className="mt-1 text-sm text-[#8B5E70]">
            O que donas de estúdio dizem sobre a Sofia
          </p>

          <div className="mt-8 rounded-3xl border border-[#F3DCE4] bg-white p-8 shadow-lg shadow-[#9D174D]/5">
            <p className="text-base italic leading-relaxed text-[#3B1726] sm:text-lg">
              &ldquo;Excelente atendimento e resultados incríveis! Antes eu perdia clientes por
              demorar horas para responder entre um procedimento e outro.&rdquo;
            </p>
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-sm font-bold text-[#3B1726]">Camila Souza</span>
              <span className="flex items-center gap-0.5 text-amber-400">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Simulador Ao Vivo */}
      <section
        id="simulador-beleza"
        className="bg-[#1A0D14] px-4 py-14 text-white sm:px-6"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Converse com a Sofia agora
            </h2>
            <p className="mt-1 text-sm text-rose-200/80">
              Simulação real de atendimento para estúdios de beleza
            </p>
          </div>
          <InteractiveShowroom defaultNicheId="beleza" lockNiche />
        </div>
      </section>

      {/* Faixa CTA Magenta + Footer Vinho */}
      <section className="bg-[#9D174D] px-4 py-8 text-white sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <CalendarHeart className="h-8 w-8 text-rose-200" />
            <div>
              <p className="text-lg font-extrabold">Ative sua assistente hoje mesmo!</p>
              <p className="text-xs text-rose-100">
                7 dias grátis sem cartão de crédito • Iterum Studio
              </p>
            </div>
          </div>
          <Link
            href="/cadastro?nicho=beleza"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#9D174D] shadow-md transition hover:bg-rose-50"
          >
            <MessageCircle className="h-4 w-4" />
            Começar teste grátis
          </Link>
        </div>
      </section>

      <footer className="bg-[#4C0D26] px-4 py-6 text-center text-xs text-rose-200/80 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <span>© {new Date().getFullYear()} Iterum Studio • Sofia para Beleza &amp; Estética</span>
          <Link href="/termos" className="underline-offset-2 hover:text-white hover:underline">
            Termos de Uso
          </Link>
          <Link href="/privacidade" className="underline-offset-2 hover:text-white hover:underline">
            Privacidade (LGPD)
          </Link>
        </div>
      </footer>
    </main>
  );
}
