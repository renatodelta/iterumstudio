import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";
import type { VerticalTheme } from "@/lib/presets/niche-themes";

export function VerticalLandingTemplate({ theme }: { theme: VerticalTheme }) {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#080B18] text-white">
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 ${theme.radialGlowClass}`}
      />
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none fixed inset-0 opacity-85"
      />

      {/* Header Glassmórfico */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080B18]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-xs font-extrabold tracking-tight text-[#080B18] shadow-md">
              IS
            </div>
            <span className="text-lg font-extrabold tracking-tight text-white">
              Iterum Studio
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
            <Link href="/beleza" className="transition hover:text-white">
              Beleza
            </Link>
            <Link href="/professores" className="transition hover:text-white">
              Professores
            </Link>
            <Link href="/saude" className="transition hover:text-white">
              Saúde
            </Link>
            <Link href="/plano" className="transition hover:text-white">
              Planos
            </Link>
          </nav>

          <Link
            href="/plano"
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${theme.primaryButtonClass}`}
          >
            7 dias grátis
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${theme.badgeClass}`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {theme.eyebrow}
          </span>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            {theme.headline}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {theme.subheadline}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/plano"
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition sm:w-auto ${theme.primaryButtonClass}`}
            >
              {theme.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#demo-sofia"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition hover:bg-white/10 sm:w-auto"
            >
              Testar a Sofia ao vivo
            </a>
          </div>

          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-400">
            <ShieldCheck className={`h-4 w-4 ${theme.accentTextClass}`} />
            7 dias grátis sem cartão de crédito • Você pode personalizar o nome da assistente depois
          </p>
        </div>
      </section>

      {/* Benefícios da Vertical */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {theme.highlights.map((item) => (
            <div
              key={item.title}
              className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition ${theme.cardBorderHoverClass}`}
            >
              <div
                className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${theme.iconBgClass}`}
              >
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Showroom Interativo da Sofia */}
      <section id="demo-sofia" className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            Veja a Sofia atendendo em{" "}
            <span className={theme.accentTextClass}>{theme.preset.label}</span>
          </h2>
          <p className="mt-2 text-sm text-zinc-300">
            Simulação real das regras de agenda deste nicho. Envie uma mensagem abaixo para testar.
          </p>
        </div>

        <InteractiveShowroom defaultNicheId={theme.id} />
      </section>

      {/* Prova / Rodapé CTA */}
      <section className="relative z-10 mx-auto max-w-4xl px-4 pb-20 pt-8 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-md">
          <p className="text-base italic leading-relaxed text-zinc-200 sm:text-lg">
            &ldquo;{theme.proofQuote.text}&rdquo;
          </p>
          <p className={`mt-3 text-xs font-semibold uppercase tracking-wider ${theme.accentTextClass}`}>
            {theme.proofQuote.author}
          </p>

          <div className="mt-6">
            <Link
              href="/plano"
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition ${theme.primaryButtonClass}`}
            >
              Começar teste grátis de 7 dias
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
