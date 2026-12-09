"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  GraduationCap,
  Lock,
  MessageCircle,
  Repeat,
  Trophy,
  Video,
} from "lucide-react";
import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";
import { MetaViewContent } from "@/components/analytics/MetaViewContent";

export function ProfessoresLanding() {
  const [hoursBefore, setHoursBefore] = useState<18 | 3>(3);
  const minHours = 12;
  const allowed = hoursBefore >= minHours;

  return (
    <main className="min-h-screen bg-white text-[#1E3A8A]">
      <MetaViewContent niche="EDUCATION" label="Educação & Aulas" />
      {/* Navbar Educacional Limpa */}
      <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E3A8A] text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-extrabold leading-tight text-[#1E3A8A]">
                Sofia • Aulas Particulares
              </span>
              <span className="block text-[11px] text-slate-500">
                por Iterum Studio
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#inicio" className="hover:text-[#1E40AF]">
              Início
            </a>
            <a href="#regras" className="hover:text-[#1E40AF]">
              Regras
            </a>
            <a href="#depoimentos" className="hover:text-[#1E40AF]">
              Depoimentos
            </a>
            <a href="#simulador-professores" className="hover:text-[#1E40AF]">
              Simulador
            </a>
          </nav>

          <Link
            href="/cadastro?nicho=professores"
            className="rounded-full bg-[#2563EB] px-5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#1D4ED8]"
          >
            Testar 7 dias grátis
          </Link>
        </div>
      </header>

      {/* Hero Azul-Gelo + Botão Amarelo-Ouro + Foto */}
      <section
        id="inicio"
        className="bg-gradient-to-r from-[#EBF2FF] via-[#F4F8FF] to-[#EBF2FF]"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-12 lg:pb-24 lg:pt-14">
          <div className="lg:col-span-6">
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#1E3A8A] sm:text-5xl">
              Agenda sob medida para você e seus alunos!
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              Organize aulas particulares, experimentais e pacotes mensais no WhatsApp — com
              bloqueio automático de remarcação fora do prazo.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/cadastro?nicho=professores"
                className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-7 py-3.5 text-sm font-extrabold text-[#1E3A8A] shadow-md shadow-amber-500/20 transition hover:bg-[#EAB308]"
              >
                Solicite seu teste grátis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#simulador-professores"
                className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#1E3A8A] transition hover:border-[#2563EB]"
              >
                Simular WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl shadow-blue-900/10">
              <img
                src="/images/verticals/professores-hero.jpg"
                alt="Professor particular com agenda organizada"
                className="h-[280px] w-full object-cover object-center sm:h-[360px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5 Cards Flutuantes (estilo referência Aprender+) */}
      <section className="relative z-20 mx-auto -mt-12 max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-3">
          {[
            { icon: Lock, label: "Antecedência 12h" },
            { icon: Repeat, label: "Reposições" },
            { icon: BookOpen, label: "Pacotes Mensais" },
            { icon: Video, label: "Aulas Online" },
            { icon: CalendarClock, label: "Lembretes" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-2xl border border-blue-100 bg-white px-3 py-5 text-center shadow-lg shadow-blue-900/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1E40AF]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-xs font-bold text-[#1E3A8A]">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Seção Split: Simulador de Política à Esquerda + Proposta à Direita */}
      <section id="regras" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-blue-100 bg-[#F4F8FF] p-6 shadow-lg shadow-blue-900/5 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-blue-100 pb-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Regra de Antecedência ({minHours}h)
                </p>
                <p className="text-sm font-bold text-[#1E3A8A]">
                  Teste quando um aluno tenta remarcar
                </p>
              </div>
              <Lock className="h-5 w-5 text-[#2563EB]" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setHoursBefore(18)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                  hoursBefore === 18
                    ? "border-[#2563EB] bg-[#2563EB] text-white"
                    : "border-blue-200 bg-white text-slate-600 hover:border-[#2563EB]"
                }`}
              >
                18h antes da aula
              </button>
              <button
                type="button"
                onClick={() => setHoursBefore(3)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                  hoursBefore === 3
                    ? "border-[#2563EB] bg-[#2563EB] text-white"
                    : "border-blue-200 bg-white text-slate-600 hover:border-[#2563EB]"
                }`}
              >
                3h antes da aula
              </button>
            </div>

            <div
              className={`mt-4 rounded-2xl border p-4 text-xs leading-relaxed ${
                allowed
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-amber-200 bg-amber-50 text-amber-950"
              }`}
            >
              <p className="font-bold">
                {allowed
                  ? "✓ Remarcação liberada automaticamente"
                  : "✕ Bloqueado pela regra de antecedência"}
              </p>
              <p className="mt-1">
                {allowed
                  ? "A Sofia mostra os horários disponíveis da semana e registra a reposição."
                  : `"Nosso combinado exige ${minHours}h de antecedência para remarcar. Posso acionar o professor para avaliar uma exceção?"`}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#1E3A8A] sm:text-4xl">
              Ensino organizado para melhores resultados
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Aulas dinâmicas exigem foco. Deixe a Sofia responder dúvidas sobre horários,
              confirmar aulas experimentais e aplicar sua política de cancelamento sem desgaste.
            </p>
            <div className="mt-6">
              <Link
                href="/cadastro?nicho=professores"
                className="inline-flex items-center gap-2 rounded-full bg-[#1E40AF] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1E3A8A]"
              >
                Conhecer planos e diferenciais
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos em 3 Colunas (estilo referência) */}
      <section
        id="depoimentos"
        className="bg-[#F4F8FF] px-4 py-14 sm:px-6"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-extrabold text-[#1E3A8A]">
            Depoimentos de Professores e Tutores
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                quote:
                  "“As aulas ficaram muito mais organizadas e meus alunos já entendem a regra de antecedência na hora.”",
                name: "Mariana Alves",
              },
              {
                quote:
                  "“Excelente ferramenta! Parei de perder meus intervalos respondendo mensagem de reposição.”",
                name: "Carlos Pereira",
              },
              {
                quote:
                  "“Recomendo! Fiquei muito satisfeita com a praticidade para marcar aulas experimentais.”",
                name: "Juliana Souza",
              },
            ].map((dep) => (
              <div
                key={dep.name}
                className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
              >
                <p className="text-sm leading-relaxed text-slate-600">{dep.quote}</p>
                <p className="mt-4 text-xs font-extrabold text-[#1E3A8A]">
                  {dep.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simulador Ao Vivo */}
      <section
        id="simulador-professores"
        className="bg-[#0F172A] px-4 py-14 text-white sm:px-6"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Converse com a Sofia agora
            </h2>
            <p className="mt-1 text-sm text-sky-200/80">
              Simulação real de atendimento para professores particulares
            </p>
          </div>
          <InteractiveShowroom defaultNicheId="professores" lockNiche />
        </div>
      </section>

      {/* Faixa CTA Azul-Marinho com Botão Amarelo-Ouro + Footer Branco */}
      <section className="bg-[#1E3A8A] px-4 py-8 text-white sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <Trophy className="h-8 w-8 text-[#FACC15]" />
            <div>
              <p className="text-lg font-extrabold">Invista na sua organização!</p>
              <p className="text-xs text-blue-100">
                7 dias grátis sem cartão de crédito • Iterum Studio
              </p>
            </div>
          </div>
          <Link
            href="/cadastro?nicho=professores"
            className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-6 py-3 text-sm font-extrabold text-[#1E3A8A] shadow-md transition hover:bg-[#EAB308]"
          >
            <MessageCircle className="h-4 w-4" />
            Começar teste grátis
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 py-6 text-center text-xs text-slate-500 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <span>© {new Date().getFullYear()} Iterum Studio • Sofia para Professores &amp; Tutores</span>
          <Link href="/termos" className="underline-offset-2 hover:text-slate-900 hover:underline">
            Termos de Uso
          </Link>
          <Link href="/privacidade" className="underline-offset-2 hover:text-slate-900 hover:underline">
            Privacidade (LGPD)
          </Link>
        </div>
      </footer>
    </main>
  );
}
