"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { Niche } from "@prisma/client";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { trackMetaPixel } from "@/components/analytics/MetaPixel";

const NICHE_OPTIONS: Array<{ value: Niche; label: string; hint: string }> = [
  { value: "BEAUTY", label: "Beleza & Estética", hint: "Salão, cílios, sobrancelha, estética" },
  { value: "EDUCATION", label: "Educação & Aulas", hint: "Professores particulares, idiomas, tutoria" },
  { value: "HEALTH", label: "Saúde Autônoma", hint: "Psicologia, nutrição, terapia, fono" },
];

function resolveInitialNiche(param: string | null): Niche {
  const v = (param ?? "").toLowerCase();
  if (v === "professores" || v === "education") return "EDUCATION";
  if (v === "saude" || v === "health") return "HEALTH";
  return "BEAUTY";
}

function CadastroForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [niche, setNiche] = useState<Niche>(() => resolveInitialNiche(searchParams.get("nicho")));
  const [ownerName, setOwnerName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!acceptedTerms) {
      setError("Você precisa concordar com os Termos de Uso e a Política de Privacidade.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ownerName, businessName, phone, email, password, niche, acceptedTerms }),
      });
      const data = (await res.json()) as {
        error?: string;
        redirectTo?: string;
        trackingEventId?: string;
      };
      if (!res.ok) {
        setError(data.error || "Não foi possível criar sua conta.");
        setLoading(false);
        return;
      }
      if (data.trackingEventId) {
        trackMetaPixel("CompleteRegistration", { content_name: niche }, data.trackingEventId);
        trackMetaPixel(
          "StartTrial",
          { content_name: niche, value: 0, currency: "BRL" },
          `${data.trackingEventId}-trial`
        );
      }
      router.push(data.redirectTo || "/onboarding");
      router.refresh();
    } catch {
      setError("Erro de conexão. Tente novamente.");
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080B18] px-4 py-12 text-white sm:px-6">
      <div className="mx-auto max-w-lg">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[11px] font-extrabold text-[#080B18]">
            IS
          </span>
          Iterum Studio
        </Link>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-3 py-1 text-xs font-semibold text-[#FB923C]">
            <Sparkles className="h-3.5 w-3.5" />
            7 dias grátis · Sem cartão de crédito
          </div>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Ative sua atendente virtual
          </h1>
          <p className="mt-1.5 text-sm text-zinc-300">
            Crie sua conta em 1 minuto e personalize a assistente, horários e serviços no próximo passo.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <span className="block text-xs font-semibold text-zinc-300">Seu segmento</span>
              <div className="mt-2 grid gap-2">
                {NICHE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setNiche(opt.value)}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                      niche === opt.value
                        ? "border-[#F97316] bg-[#F97316]/10"
                        : "border-white/10 bg-black/30 hover:border-white/25"
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-semibold text-white">{opt.label}</span>
                      <span className="block text-[11px] text-zinc-400">{opt.hint}</span>
                    </div>
                    {niche === opt.value && <CheckCircle2 className="h-4 w-4 text-[#F97316]" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-zinc-300" htmlFor="ownerName">
                  Seu nome
                </label>
                <input
                  id="ownerName"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Ex: Camila Rocha"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-300" htmlFor="phone">
                  WhatsApp (opcional)
                </label>
                <input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(11) 99999-9999"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300" htmlFor="businessName">
                Nome do negócio / consultório
              </label>
              <input
                id="businessName"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Ex: Studio Bela Forma"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300" htmlFor="email">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@seunegocio.com.br"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300" htmlFor="password">
                Senha (mínimo 8 caracteres)
              </label>
              <input
                id="password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                required
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-black/40 accent-[#F97316]"
              />
              <span>
                Li e concordo com os{" "}
                <Link
                  href="/termos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#FB923C] underline hover:text-white"
                >
                  Termos de Uso
                </Link>{" "}
                e a{" "}
                <Link
                  href="/privacidade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#FB923C] underline hover:text-white"
                >
                  Política de Privacidade (LGPD)
                </Link>
                .
              </span>
            </label>

            {error && (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#EA580C] disabled:opacity-60"
            >
              {loading ? "Criando sua conta..." : "Começar teste grátis de 7 dias"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-zinc-400">
            Já tem conta?{" "}
            <Link href="/login" className="font-semibold text-[#FB923C] hover:underline">
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function CadastroPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080B18]" />}>
      <CadastroForm />
    </Suspense>
  );
}
