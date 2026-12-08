"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";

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
    <main className="min-h-screen bg-[#FAF6F1] text-[#1F1714]">
      {/* Header Boutique Claro */}
      <header className="sticky top-0 z-30 border-b border-[#E8DDD5] bg-[#FAF6F1]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1F1714] text-xs font-bold tracking-wider text-[#FAF6F1]">
              IS
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-[#1F1714]">
                Sofia
              </span>
              <span className="ml-2 text-xs font-medium text-[#7A655B]">
                por Iterum Studio
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#simulador-beleza"
              className="hidden text-sm font-medium text-[#5E4B43] transition hover:text-[#1F1714] sm:inline-block"
            >
              Testar atendimento
            </a>
            <Link
              href="/plano"
              className="inline-flex items-center gap-2 rounded-full bg-[#B84A5A] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#9E3B4A]"
            >
              7 dias grátis
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Editorial Assimétrico */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#DFC9BE] bg-[#F2E9E1] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#8F3543]">
              <Sparkles className="h-3.5 w-3.5" />
              Beleza, Cílios & Estética
            </p>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#1F1714] sm:text-5xl">
              Sua cadeira cheia no WhatsApp —{" "}
              <span className="italic text-[#B84A5A]">
                mesmo com as mãos ocupadas.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5E4B43] sm:text-lg">
              Enquanto você finaliza um atendimento, a Sofia responde suas clientes em segundos,
              soma a duração de combos automaticamente e envia lembretes para evitar faltas.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/plano"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F1714] px-7 py-3.5 text-sm font-bold text-[#FAF6F1] transition hover:bg-[#362924]"
              >
                Começar 7 dias grátis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#simulador-beleza"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8C7BC] bg-white px-7 py-3.5 text-sm font-semibold text-[#1F1714] transition hover:border-[#B84A5A]"
              >
                Ver Sofia atendendo
              </a>
            </div>

            <p className="mt-4 flex items-center gap-2 text-xs text-[#7A655B]">
              <ShieldCheck className="h-4 w-4 text-[#B84A5A]" />
              Sem cartão de crédito no teste • Você pode personalizar o nome da atendente
            </p>
          </div>

          {/* Ficha de Estúdio Interativa */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E5D7CE] bg-white p-6 shadow-xl shadow-[#1F1714]/5">
              <div className="flex items-center justify-between border-b border-[#EFE6DF] pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#B84A5A]">
                    Calculadora de Combo
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#1F1714]">
                    Teste a soma automática de duração
                  </p>
                </div>
                <Clock className="h-5 w-5 text-[#B84A5A]" />
              </div>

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
                          ? "border-[#B84A5A] bg-[#FDF2F3] text-[#1F1714]"
                          : "border-[#EDE3DC] bg-[#FAF6F1]/60 text-[#6F5B52] hover:border-[#D3BEB2]"
                      }`}
                    >
                      <span className="flex items-center gap-3 text-sm font-semibold">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            active
                              ? "border-[#B84A5A] bg-[#B84A5A] text-white"
                              : "border-[#CBB8AC]"
                          }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                        {svc.name}
                      </span>
                      <span className="tabular-nums text-xs font-medium text-[#7A655B]">
                        {svc.minutes} min
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#1F1714] px-5 py-4 text-[#FAF6F1]">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#CBB8AC]">
                    Janela reservada
                  </p>
                  <p className="tabular-nums text-xl font-extrabold">
                    {totalMinutes} minutos
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-[#CBB8AC]">
                    Total do combo
                  </p>
                  <p className="tabular-nums text-xl font-extrabold text-[#F5B8C0]">
                    R$ {totalPrice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa de Métricas de Estúdio */}
      <section className="border-y border-[#E8DDD5] bg-[#F3ECE4]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
          <div>
            <p className="tabular-nums text-2xl font-extrabold text-[#B84A5A]">24/7</p>
            <p className="mt-1 text-sm font-medium text-[#4A3B35]">
              Resposta imediata no WhatsApp e direct convertido em horário marcado.
            </p>
          </div>
          <div>
            <p className="tabular-nums text-2xl font-extrabold text-[#B84A5A]">0 encaixes errados</p>
            <p className="mt-1 text-sm font-medium text-[#4A3B35]">
              Duração somada automaticamente quando a cliente pede dois ou mais procedimentos.
            </p>
          </div>
          <div>
            <p className="tabular-nums text-2xl font-extrabold text-[#B84A5A]">1 atendimento</p>
            <p className="mt-1 text-sm font-medium text-[#4A3B35]">
              Recuperado no mês já paga o investimento da assinatura inteira.
            </p>
          </div>
        </div>
      </section>

      {/* Lista Numerada Editorial + Depoimento */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#1F1714] sm:text-3xl">
              Feita para a rotina real de estúdio
            </h2>
            {[
              {
                num: "01",
                title: "Chega de perder cliente por demora no retorno",
                desc: "Quem manda mensagem às 21h ou enquanto você está com a pinça na mão recebe horários livres e fecha na hora.",
              },
              {
                num: "02",
                title: "Combos sem dor de cabeça",
                desc: "Cílios + Sobrancelha? A Sofia bloqueia o tempo completo na agenda do profissional e informa duração e valor.",
              },
              {
                num: "03",
                title: "Lembrete que reduz cadeira vazia",
                desc: "Confirmação automática antes do procedimento para evitar esquecimentos e buracos no seu dia.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="flex gap-4 border-b border-[#E8DDD5] pb-5 last:border-b-0"
              >
                <span className="tabular-nums text-lg font-extrabold text-[#B84A5A]">
                  {item.num}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#1F1714]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5E4B43]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-center rounded-3xl border border-[#E5D7CE] bg-white p-8 lg:col-span-5">
            <p className="text-lg italic leading-relaxed text-[#2F231E]">
              &ldquo;Antes eu respondia WhatsApp só no fim do dia e metade das clientes já tinha
              fechado em outro estúdio. Hoje a Sofia preenche minha semana sozinha.&rdquo;
            </p>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#B84A5A]">
              Estúdio parceiro • Beleza & Estética
            </p>
          </div>
        </div>
      </section>

      {/* Simulador Ao Vivo em Bloco de Contraste */}
      <section
        id="simulador-beleza"
        className="bg-[#141013] px-4 py-16 text-white sm:px-6"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F5B8C0]">
              Demonstração Interativa
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Converse com a Sofia como se fosse sua cliente
            </h2>
            <p className="mt-2 text-sm text-zinc-300">
              Experimente pedir dois procedimentos juntos ou perguntar valores.
            </p>
          </div>

          <InteractiveShowroom defaultNicheId="beleza" lockNiche />

          <div className="mt-12 text-center">
            <Link
              href="/plano"
              className="inline-flex items-center gap-2 rounded-full bg-[#B84A5A] px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#9E3B4A]"
            >
              Ativar 7 dias grátis no meu estúdio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
