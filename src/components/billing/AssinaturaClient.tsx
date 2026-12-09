"use client";

import { useState } from "react";
import Link from "next/link";
import type { PlanStatus, PlanTier } from "@prisma/client";
import { ArrowLeft, ArrowRight, Check, CreditCard, ShieldCheck, Sparkles } from "lucide-react";
import { trackMetaPixel } from "@/components/analytics/MetaPixel";
import { PLAN_PRICING } from "@/lib/billing/asaas-checkout";

interface AssinaturaClientProps {
  businessName: string;
  currentPlan: PlanTier;
  planStatus: PlanStatus;
  isFounder: boolean;
  trialEndsAtIso: string | null;
  reason?: string;
}

const REASON_MESSAGES: Record<string, string> = {
  trial_expired: "Seu período de teste gratuito de 7 dias terminou. Escolha um plano abaixo para reativar a sua atendente.",
  past_due: "Identificamos uma pendência na sua assinatura. Regularize o pagamento abaixo para manter o atendimento ativo.",
  canceled: "Sua assinatura está cancelada. Selecione um plano abaixo para reativar.",
  suspended: "Sua conta está temporariamente suspensa.",
};

function formatBrl(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function AssinaturaClient({
  businessName,
  currentPlan,
  planStatus,
  isFounder,
  trialEndsAtIso,
  reason,
}: AssinaturaClientProps) {
  const [selectedPlan, setSelectedPlan] = useState<PlanTier>(currentPlan);
  const [cpfCnpj, setCpfCnpj] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const plans = Object.values(PLAN_PRICING);

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    trackMetaPixel("InitiateCheckout", {
      content_name: selectedPlan,
      value: isFounder
        ? PLAN_PRICING[selectedPlan].founderPrice
        : PLAN_PRICING[selectedPlan].standardPrice,
      currency: "BRL",
    });
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: selectedPlan,
          cpfCnpj: cpfCnpj.trim() || undefined,
        }),
      });
      const data = (await res.json()) as { checkoutUrl?: string; error?: string };
      if (!res.ok || !data.checkoutUrl) {
        setError(data.error || "Não foi possível iniciar o checkout no Asaas.");
        setLoading(false);
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setError("Erro de conexão ao iniciar pagamento. Tente novamente.");
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080B18] px-4 py-12 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para configuração
          </Link>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-zinc-300">
            {businessName} · Status: {planStatus}
          </span>
        </div>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-3 py-1 text-xs font-semibold text-[#FB923C]">
            <Sparkles className="h-3.5 w-3.5" />
            Assinatura Iterum Studio
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Escolha o plano ideal para o seu negócio
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-300">
            {reason && REASON_MESSAGES[reason]
              ? REASON_MESSAGES[reason]
              : trialEndsAtIso && planStatus === "TRIAL"
              ? `Você está no teste gratuito de 7 dias (até ${new Date(trialEndsAtIso).toLocaleDateString("pt-BR")}). Ative sua assinatura quando quiser.`
              : "Pagamento recorrente mensal via Asaas (Cartão, Pix ou Boleto), com cancelamento sem multa."}
          </p>
        </div>

        <form onSubmit={handleCheckout} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            {plans.map((plan) => {
              const price = isFounder ? plan.founderPrice : plan.standardPrice;
              const isSelected = selectedPlan === plan.tier;
              return (
                <button
                  key={plan.tier}
                  type="button"
                  onClick={() => setSelectedPlan(plan.tier)}
                  className={`flex flex-col justify-between rounded-2xl border p-6 text-left transition ${
                    isSelected
                      ? "border-[#F97316] bg-[#F97316]/10 shadow-lg shadow-[#F97316]/10"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-white">{plan.label}</span>
                      {isFounder && (
                        <span className="rounded-full bg-[#F97316]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#FB923C]">
                          Fundador
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">{plan.tagline}</p>

                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold text-white">
                        {formatBrl(price)}
                      </span>
                      <span className="text-xs text-zinc-400">/mês</span>
                    </div>
                    {isFounder && (
                      <p className="mt-0.5 text-xs text-zinc-500 line-through">
                        {formatBrl(plan.standardPrice)}/mês
                      </p>
                    )}

                    <ul className="mt-5 space-y-2.5 text-xs text-zinc-200">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F97316]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-3 text-xs font-semibold">
                    {isSelected ? (
                      <span className="text-[#FB923C]">Plano selecionado ✓</span>
                    ) : (
                      <span className="text-zinc-400">Selecionar {plan.label}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="grid items-end gap-4 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <label className="block text-xs font-semibold text-zinc-300" htmlFor="cpfCnpj">
                  CPF ou CNPJ para nota fiscal / Asaas (opcional)
                </label>
                <input
                  id="cpfCnpj"
                  type="text"
                  value={cpfCnpj}
                  onChange={(e) => setCpfCnpj(e.target.value)}
                  placeholder="000.000.000-00"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#EA580C] disabled:opacity-60"
                >
                  <CreditCard className="h-4 w-4" />
                  {loading
                    ? "Gerando checkout seguro..."
                    : `Ir para pagamento (${PLAN_PRICING[selectedPlan].label})`}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {error && (
              <p className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">
                {error}
              </p>
            )}

            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-zinc-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Checkout hospedado pelo Asaas. Liberação automática via webhook após confirmação.
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}
