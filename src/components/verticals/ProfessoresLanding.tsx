"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarX2,
  CheckCircle2,
  Clock,
  Lock,
  Repeat,
  ShieldCheck,
} from "lucide-react";
import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";

export function ProfessoresLanding() {
  const [hoursBefore, setHoursBefore] = useState<18 | 3>(3);
  const minHours = 12;
  const allowed = hoursBefore >= minHours;

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Header Crisp SaaS */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] text-xs font-extrabold text-white">
              IS
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-slate-900">
                Iterum Studio
              </span>
              <span className="ml-2 rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                Para Professores
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#simulador-professores"
              className="hidden text-sm font-medium text-slate-600 transition hover:text-slate-900 sm:inline-block"
            >
              Simular WhatsApp
            </a>
            <Link
              href="/plano"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
            >
              Testar 7 dias grátis
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Estruturado */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pt-18">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              <BookOpen className="h-3.5 w-3.5" />
              Idiomas, Reforço Escolar, Música & Tutoria
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.1]">
              Pare de negociar reposição de aula pelo WhatsApp entre um aluno e outro.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              A Sofia organiza aulas avulsas, experimentais e pacotes mensais na sua agenda —
              e aplica sua regra de antecedência mínima automaticamente, sem desgaste.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm font-medium text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                Bloqueio automático de remarcações fora do prazo (ex.: 12h ou 24h antes)
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                Distinção clara entre aula avulsa, experimental e reposição de pacote
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                7 dias grátis sem cartão de crédito • Nome da assistente personalizável
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/plano"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1D4ED8]"
              >
                Criar conta grátis (7 dias)
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#simulador-professores"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Testar Sofia agora
              </a>
            </div>
          </div>

          {/* Simulador de Regra de Antecedência Claro */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Simulador de Política
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    Antecedência mínima configurada: {minHours}h
                  </p>
                </div>
                <Lock className="h-5 w-5 text-[#2563EB]" />
              </div>

              <p className="mt-4 text-xs font-medium text-slate-600">
                Clique para testar quando um aluno pede remarcação:
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setHoursBefore(18)}
                  className={`rounded-lg border px-3 py-2.5 text-xs font-bold transition ${
                    hoursBefore === 18
                      ? "border-[#2563EB] bg-blue-50 text-blue-800"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  18h antes da aula
                </button>
                <button
                  type="button"
                  onClick={() => setHoursBefore(3)}
                  className={`rounded-lg border px-3 py-2.5 text-xs font-bold transition ${
                    hoursBefore === 3
                      ? "border-[#2563EB] bg-blue-50 text-blue-800"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  3h antes da aula
                </button>
              </div>

              <div
                className={`mt-4 rounded-xl border p-4 text-xs leading-relaxed ${
                  allowed
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                    : "border-amber-200 bg-amber-50 text-amber-950"
                }`}
              >
                <p className="font-bold">
                  {allowed
                    ? "✓ Remarcação liberada na hora"
                    : "✕ Bloqueado automaticamente pela regra"}
                </p>
                <p className="mt-1">
                  {allowed
                    ? "A Sofia envia os horários livres da semana e já atualiza a aula do aluno."
                    : `"Nosso combinado exige ${minHours}h de antecedência para remarcar sem custo. Quer que eu avise o professor para avaliar uma exceção?"`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid de Produtividade */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-5 md:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:col-span-7">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
              <CalendarX2 className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Fim do &ldquo;professor, posso jogar minha aula para amanhã?&rdquo;
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Quando o prazo mínimo expira, você não precisa ser o chato que diz não. A Sofia
              explica a política com cordialidade e protege sua hora-aula.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:col-span-5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
              <Repeat className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Pacotes & Reposições
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Antes de confirmar, a Sofia identifica se o aluno quer aula experimental, avulsa ou
              reposição de pacote mensal.
            </p>
          </div>
        </div>
      </section>

      {/* Comparativo Antes vs Depois */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Sem organização automática
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>• Mensagens no intervalo de 10 minutos entre aulas</li>
              <li>• Aluno desmarca 1h antes e espera reposição gratuita</li>
              <li>• Planilha manual para lembrar quem já remarcou no mês</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Com a Sofia no WhatsApp
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-slate-800">
              <li>• Atendimento 24h que fecha aula experimental e reposição sozinho</li>
              <li>• Regra de antecedência mínima aplicada com educação e firmeza</li>
              <li>• Lembrete automático antes da aula (online ou presencial)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Simulador Ao Vivo (Dark Container para contraste do chat) */}
      <section
        id="simulador-professores"
        className="mt-8 bg-[#0F172A] px-4 py-16 text-white sm:px-6"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
              <Clock className="h-3.5 w-3.5" />
              Teste em tempo real
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Converse com a Sofia como um aluno
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Experimente pedir uma aula experimental, reposição ou perguntar a política de cancelamento.
            </p>
          </div>

          <InteractiveShowroom defaultNicheId="professores" lockNiche />

          <div className="mt-12 flex flex-col items-center gap-3 text-center">
            <Link
              href="/plano"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#1D4ED8]"
            >
              Começar 7 dias grátis sem cartão
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-sky-300" />
              Cancele quando quiser durante o período de teste
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
