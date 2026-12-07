"use client";

import { useState } from "react";
import { CalendarClock, Check, Lock, ShieldCheck, Sparkles } from "lucide-react";

const BEAUTY_SERVICES = [
  { id: "cilios", name: "Extensão de Cílios", minutes: 90, price: 170 },
  { id: "sobrancelha", name: "Design de Sobrancelha", minutes: 30, price: 65 },
  { id: "hidra", name: "Hidra Gloss Labial", minutes: 25, price: 85 },
];

export function BeautyComboPreview() {
  const [selected, setSelected] = useState<string[]>(["cilios", "sobrancelha"]);

  function toggle(id: string) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  }

  const chosen = BEAUTY_SERVICES.filter((s) => selected.includes(s.id));
  const totalMinutes = chosen.reduce((acc, s) => acc + s.minutes, 0);
  const totalPrice = chosen.reduce((acc, s) => acc + s.price, 0);

  return (
    <div className="rounded-2xl border border-rose-300/20 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-rose-200">
          Simulador de Combo Automático
        </span>
        <Sparkles className="h-4 w-4 text-rose-300" />
      </div>

      <p className="mt-3 text-xs text-zinc-300">
        Toque nos serviços para ver como a Sofia soma a duração na agenda:
      </p>

      <div className="mt-3 space-y-2">
        {BEAUTY_SERVICES.map((svc) => {
          const active = selected.includes(svc.id);
          return (
            <button
              key={svc.id}
              type="button"
              onClick={() => toggle(svc.id)}
              className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                active
                  ? "border-rose-400/50 bg-rose-500/15 text-white"
                  : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25"
              }`}
            >
              <span className="flex items-center gap-2.5 font-medium">
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded border ${
                    active ? "border-rose-300 bg-rose-500 text-white" : "border-white/25"
                  }`}
                >
                  {active && <Check className="h-3 w-3" />}
                </span>
                {svc.name}
              </span>
              <span className="tabular-nums text-xs text-zinc-300">
                {svc.minutes} min • R$ {svc.price}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-rose-400/25 bg-black/30 px-4 py-3">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-zinc-400">
            Tempo bloqueado na agenda
          </p>
          <p className="tabular-nums text-lg font-extrabold text-rose-200">
            {totalMinutes} min
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] uppercase tracking-wider text-zinc-400">
            Valor estimado
          </p>
          <p className="tabular-nums text-lg font-extrabold text-white">
            R$ {totalPrice}
          </p>
        </div>
      </div>
    </div>
  );
}

export function EducationPolicyPreview() {
  const [hoursBefore, setHoursBefore] = useState<18 | 3>(3);
  const minHours = 12;
  const allowed = hoursBefore >= minHours;

  return (
    <div className="rounded-2xl border border-indigo-300/20 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-sky-200">
          Regra de Antecedência ({minHours}h)
        </span>
        <Lock className="h-4 w-4 text-sky-300" />
      </div>

      <p className="mt-3 text-xs text-zinc-300">
        Simule quando o aluno tenta remarcar pelo WhatsApp:
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setHoursBefore(18)}
          className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
            hoursBefore === 18
              ? "border-sky-400/60 bg-sky-500/20 text-white"
              : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25"
          }`}
        >
          18h antes da aula
        </button>
        <button
          type="button"
          onClick={() => setHoursBefore(3)}
          className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
            hoursBefore === 3
              ? "border-indigo-400/60 bg-indigo-500/20 text-white"
              : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25"
          }`}
        >
          3h antes da aula
        </button>
      </div>

      <div
        className={`mt-4 rounded-xl border p-3.5 text-xs leading-relaxed ${
          allowed
            ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-100"
            : "border-amber-400/30 bg-amber-500/10 text-amber-100"
        }`}
      >
        <p className="font-bold">
          {allowed
            ? "✓ Remarcação liberada automaticamente"
            : "✕ Bloqueado pela regra de antecedência"}
        </p>
        <p className="mt-1 text-zinc-200">
          {allowed
            ? "Sofia mostra os horários livres da semana e registra a reposição do pacote."
            : `"Nosso combinado exige ${minHours}h de antecedência para remarcar. Posso chamar o professor para avaliar exceção?"`}
        </p>
      </div>
    </div>
  );
}

const HEALTH_SLOTS = [
  { id: "ter-14", label: "Terças • 14:00", dates: ["10/12", "17/12", "24/12", "31/12"] },
  { id: "qui-18", label: "Quintas • 18:00", dates: ["12/12", "19/12", "26/12", "02/01"] },
];

export function HealthRecurrencePreview() {
  const [slotId, setSlotId] = useState<string>("ter-14");
  const current = HEALTH_SLOTS.find((s) => s.id === slotId) ?? HEALTH_SLOTS[0];

  return (
    <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-teal-300/20 bg-white/[0.04] p-5 text-left shadow-2xl backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-200">
          <CalendarClock className="h-4 w-4 text-teal-300" />
          Agenda Recorrente Semanal + Sigilo LGPD
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-teal-400/30 bg-teal-500/10 px-2.5 py-0.5 text-[11px] font-medium text-teal-200">
          <ShieldCheck className="h-3 w-3" />
          Sem exposição clínica
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {HEALTH_SLOTS.map((slot) => (
          <button
            key={slot.id}
            type="button"
            onClick={() => setSlotId(slot.id)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              slot.id === slotId
                ? "border-teal-400/60 bg-teal-500/20 text-white"
                : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25"
            }`}
          >
            {slot.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {current.dates.map((date, idx) => (
          <div
            key={date}
            className="rounded-xl border border-white/10 bg-black/25 px-3 py-2.5 text-center"
          >
            <p className="text-[10px] uppercase tracking-wider text-zinc-400">
              Sessão {idx + 1}
            </p>
            <p className="tabular-nums mt-0.5 text-sm font-bold text-teal-200">
              {date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
