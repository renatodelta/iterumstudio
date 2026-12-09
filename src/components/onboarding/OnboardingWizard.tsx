"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Niche, PlanStatus } from "@prisma/client";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Building2,
  Check,
  Clock,
  CreditCard,
  ListChecks,
  LogOut,
  Plus,
  Trash2,
} from "lucide-react";

export interface DaySchedule {
  active: boolean;
  start: string;
  end: string;
  lunchStart: string;
  lunchEnd: string;
}

export interface OnboardingServiceItem {
  id?: string;
  name: string;
  durationMinutes: number;
  priceCents: number | null;
}

export interface OnboardingInitialData {
  business: {
    name: string;
    niche: Niche;
    assistantName: string;
    aiTone: string;
    phone: string;
    address: string;
    minCancelHours: number;
    reminderHoursBefore: number;
    planStatus: PlanStatus;
    trialEndsAtIso: string | null;
  };
  professionalName: string;
  workingHours: Record<string, DaySchedule>;
  services: OnboardingServiceItem[];
}

const STEPS = [
  { id: 1, title: "Negócio", icon: Building2 },
  { id: 2, title: "Assistente", icon: Bot },
  { id: 3, title: "Horários", icon: Clock },
  { id: 4, title: "Serviços", icon: ListChecks },
] as const;

const WEEKDAYS: Array<{ key: string; label: string }> = [
  { key: "1", label: "Segunda-feira" },
  { key: "2", label: "Terça-feira" },
  { key: "3", label: "Quarta-feira" },
  { key: "4", label: "Quinta-feira" },
  { key: "5", label: "Sexta-feira" },
  { key: "6", label: "Sábado" },
  { key: "0", label: "Domingo" },
];

const NICHE_LABELS: Record<Niche, string> = {
  BEAUTY: "Beleza & Estética",
  EDUCATION: "Educação & Aulas",
  HEALTH: "Saúde Autônoma",
};

export function OnboardingWizard({ initial }: { initial: OnboardingInitialData }) {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [saving, setSaving] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Passo 1
  const [businessName, setBusinessName] = useState(initial.business.name);
  const [niche, setNiche] = useState<Niche>(initial.business.niche);
  const [phone, setPhone] = useState(initial.business.phone);
  const [address, setAddress] = useState(initial.business.address);
  const [professionalName, setProfessionalName] = useState(initial.professionalName);

  // Passo 2
  const [assistantName, setAssistantName] = useState(initial.business.assistantName || "Sofia");
  const [aiTone, setAiTone] = useState(initial.business.aiTone);
  const [minCancelHours, setMinCancelHours] = useState(initial.business.minCancelHours);
  const [reminderHoursBefore, setReminderHoursBefore] = useState(
    initial.business.reminderHoursBefore
  );

  // Passo 3
  const [workingHours, setWorkingHours] = useState<Record<string, DaySchedule>>(
    initial.workingHours
  );

  // Passo 4
  const [services, setServices] = useState<OnboardingServiceItem[]>(initial.services);

  function updateDay(dayKey: string, patch: Partial<DaySchedule>) {
    setWorkingHours((prev) => ({
      ...prev,
      [dayKey]: { ...prev[dayKey], ...patch },
    }));
  }

  function addService() {
    setServices((prev) => [...prev, { name: "", durationMinutes: 50, priceCents: 12000 }]);
  }

  function updateService(index: number, patch: Partial<OnboardingServiceItem>) {
    setServices((prev) => prev.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  function removeService(index: number) {
    if (services.length <= 1) return;
    setServices((prev) => prev.filter((_, i) => i !== index));
  }

  async function saveAll(goNextStep?: number) {
    setError(null);
    setSavedBanner(false);
    setSaving(true);
    try {
      const res = await fetch("/api/app/onboarding", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          niche,
          phone,
          address,
          professionalName,
          assistantName,
          aiTone,
          minCancelHours,
          reminderHoursBefore,
          workingHours,
          services,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || "Não foi possível salvar suas configurações.");
        setSaving(false);
        return;
      }
      if (goNextStep) {
        setStep(goNextStep);
      } else {
        setSavedBanner(true);
      }
    } catch {
      setError("Erro de conexão ao salvar. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[#080B18] px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-4xl">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-xs font-extrabold text-[#080B18]">
              IS
            </div>
            <div>
              <h1 className="text-base font-bold text-white">Configuração Inicial (4 Passos)</h1>
              <p className="text-xs text-zinc-400">
                {initial.business.planStatus === "TRIAL" && initial.business.trialEndsAtIso
                  ? `Teste grátis ativo até ${new Date(
                      initial.business.trialEndsAtIso
                    ).toLocaleDateString("pt-BR")}`
                  : `Plano: ${initial.business.planStatus}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/assinatura"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-3.5 py-1.5 text-xs font-semibold text-[#FB923C] transition hover:bg-[#F97316]/20"
            >
              <CreditCard className="h-3.5 w-3.5" />
              Assinar plano
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/30 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sair
            </button>
          </div>
        </div>

        {/* Stepper */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STEPS.map((s) => {
            const Icon = s.icon;
            const active = step === s.id;
            const completed = step > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                  active
                    ? "border-[#F97316] bg-[#F97316]/15 text-white"
                    : completed
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                    : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    active
                      ? "bg-[#F97316] text-white"
                      : completed
                      ? "bg-emerald-500 text-black"
                      : "bg-white/10 text-zinc-300"
                  }`}
                >
                  {completed ? <Check className="h-3.5 w-3.5" /> : s.id}
                </span>
                <span className="flex items-center gap-1.5 truncate">
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Card do Passo Atual */}
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold">1. Dados do seu negócio</h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Essas informações ajustam automaticamente os termos e regras da sua agenda.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300">
                    Nome do negócio / consultório
                  </label>
                  <input
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300">
                    Profissional responsável
                  </label>
                  <input
                    value={professionalName}
                    onChange={(e) => setProfessionalName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300">Segmento</label>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {(["BEAUTY", "EDUCATION", "HEALTH"] as Niche[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setNiche(item)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                        niche === item
                          ? "border-[#F97316] bg-[#F97316]/15 text-white"
                          : "border-white/10 bg-black/30 text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      {NICHE_LABELS[item]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300">
                    WhatsApp de contato
                  </label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300">
                    Endereço ou link de atendimento online
                  </label>
                  <input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Rua Exemplo, 120 ou Google Meet"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold">2. Identidade da sua atendente</h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Por padrão ela se chama <strong>Sofia</strong>, mas você pode personalizar o nome e
                  o tom de atendimento para a sua marca.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300">
                    Nome da atendente virtual
                  </label>
                  <input
                    value={assistantName}
                    onChange={(e) => setAssistantName(e.target.value)}
                    placeholder="Sofia"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300">Tom de voz</label>
                  <input
                    value={aiTone}
                    onChange={(e) => setAiTone(e.target.value)}
                    placeholder="cordial, objetivo e acolhedor"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300">
                    Antecedência mínima p/ remarcação (horas)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={72}
                    value={minCancelHours}
                    onChange={(e) => setMinCancelHours(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300">
                    Lembrete automático antes do horário (horas)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={72}
                    value={reminderHoursBefore}
                    onChange={(e) => setReminderHoursBefore(Number(e.target.value) || 24)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-zinc-300">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#FB923C]">
                  Prévia da saudação no WhatsApp
                </span>
                <p className="mt-1.5 leading-relaxed text-zinc-100">
                  &ldquo;Olá! Aqui é a <strong>{assistantName || "Sofia"}</strong>, assistente de{" "}
                  <strong>{businessName || "seu espaço"}</strong>. Como posso ajudar com o seu
                  agendamento hoje?&rdquo;
                </p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold">3. Horários de atendimento</h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Defina os dias e horários em que a {assistantName || "Sofia"} pode oferecer vagas.
                </p>
              </div>

              <div className="space-y-2.5">
                {WEEKDAYS.map(({ key, label }) => {
                  const day = workingHours[key] ?? {
                    active: false,
                    start: "09:00",
                    end: "18:00",
                    lunchStart: "",
                    lunchEnd: "",
                  };
                  return (
                    <div
                      key={key}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-xs"
                    >
                      <label className="flex min-w-[140px] cursor-pointer items-center gap-2.5 font-semibold text-white">
                        <input
                          type="checkbox"
                          checked={day.active}
                          onChange={(e) => updateDay(key, { active: e.target.checked })}
                          className="h-4 w-4 accent-[#F97316]"
                        />
                        {label}
                      </label>

                      {day.active ? (
                        <div className="flex flex-wrap items-center gap-2 text-zinc-300">
                          <span>Das</span>
                          <input
                            type="time"
                            value={day.start}
                            onChange={(e) => updateDay(key, { start: e.target.value })}
                            className="rounded-lg border border-white/15 bg-black/50 px-2 py-1 text-white"
                          />
                          <span>às</span>
                          <input
                            type="time"
                            value={day.end}
                            onChange={(e) => updateDay(key, { end: e.target.value })}
                            className="rounded-lg border border-white/15 bg-black/50 px-2 py-1 text-white"
                          />
                          <span className="ml-2 text-zinc-500">Almoço:</span>
                          <input
                            type="time"
                            value={day.lunchStart}
                            onChange={(e) => updateDay(key, { lunchStart: e.target.value })}
                            className="rounded-lg border border-white/15 bg-black/50 px-2 py-1 text-white"
                          />
                          <span>-</span>
                          <input
                            type="time"
                            value={day.lunchEnd}
                            onChange={(e) => updateDay(key, { lunchEnd: e.target.value })}
                            className="rounded-lg border border-white/15 bg-black/50 px-2 py-1 text-white"
                          />
                        </div>
                      ) : (
                        <span className="text-zinc-500">Fechado</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">4. Serviços, durações e valores</h2>
                  <p className="mt-1 text-sm text-zinc-400">
                    A {assistantName || "Sofia"} usa a duração exata de cada item para calcular os
                    horários livres.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addService}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:border-[#F97316]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Adicionar item
                </button>
              </div>

              <div className="space-y-3">
                {services.map((svc, idx) => (
                  <div
                    key={svc.id ?? `new-${idx}`}
                    className="grid items-end gap-3 rounded-xl border border-white/10 bg-black/30 p-3.5 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-6">
                      <label className="block text-[11px] font-semibold text-zinc-400">
                        Nome do serviço / aula / sessão
                      </label>
                      <input
                        value={svc.name}
                        onChange={(e) => updateService(idx, { name: e.target.value })}
                        placeholder="Ex: Sessão Individual"
                        className="mt-1 w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#F97316] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold text-zinc-400">
                        Duração (min)
                      </label>
                      <input
                        type="number"
                        min={10}
                        max={480}
                        value={svc.durationMinutes}
                        onChange={(e) =>
                          updateService(idx, { durationMinutes: Number(e.target.value) || 30 })
                        }
                        className="mt-1 w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#F97316] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-semibold text-zinc-400">
                        Valor (R$)
                      </label>
                      <input
                        type="number"
                        min={0}
                        step="0.01"
                        value={svc.priceCents !== null ? svc.priceCents / 100 : ""}
                        onChange={(e) => {
                          const v = e.target.value;
                          updateService(idx, {
                            priceCents: v === "" ? null : Math.round(Number(v) * 100),
                          });
                        }}
                        placeholder="150.00"
                        className="mt-1 w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#F97316] focus:outline-none"
                      />
                    </div>
                    <div className="flex justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => removeService(idx)}
                        disabled={services.length <= 1}
                        title="Remover"
                        className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:border-red-500/40 hover:text-red-300 disabled:opacity-30"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {error && (
            <p className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">
              {error}
            </p>
          )}

          {savedBanner && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
              <span>
                Configurações salvas! Sua atendente <strong>{assistantName || "Sofia"}</strong>{" "}
                está pronta para operar com essas regras.
              </span>
              <Link
                href="/assinatura"
                className="font-bold text-white underline underline-offset-4 hover:text-[#FB923C]"
              >
                Escolher plano no Asaas →
              </Link>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1 || saving}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-white/30 disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </button>

            {step < 4 ? (
              <button
                type="button"
                disabled={saving}
                onClick={() => saveAll(step + 1)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#EA580C] disabled:opacity-60"
              >
                {saving ? "Salvando..." : "Salvar e continuar"}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={saving}
                onClick={() => saveAll()}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-xs font-bold text-black transition hover:bg-emerald-400 disabled:opacity-60"
              >
                <Check className="h-4 w-4" />
                {saving ? "Finalizando..." : "Finalizar configuração"}
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
