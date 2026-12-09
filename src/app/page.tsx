import Link from "next/link";
import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  ClipboardList,
  Layers,
  MessageCircle,
  Rocket,
  ShieldCheck,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#080B18] text-white">
      {/* Gradiente Roxo -> Azul Profundo + Grid Quadriculado */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_12%_12%,rgba(124,58,237,0.42),rgba(37,99,235,0.22)_38%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none fixed inset-0 opacity-90"
      />

      {/* Header Glassmórfico */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080B18]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-xs font-extrabold tracking-tight text-[#080B18] shadow-md">
              IS
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-lg font-extrabold tracking-tight text-white">
                Iterum Studio
              </span>
              <span className="rounded-full border border-white/25 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-200">
                IA
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-medium text-zinc-300 md:flex">
            <a href="#simulador" className="transition hover:text-white">
              Simulador
            </a>
            <a href="#como-funciona" className="transition hover:text-white">
              Como funciona
            </a>
          </nav>

          <a
            href="/cadastro"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition hover:border-[#F97316] hover:bg-[#F97316] hover:text-white"
          >
            Testar 7 dias grátis
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Hero Roxo/Azul + Grid + Cards Glassmórficos + Destaque Laranja */}
      <section className="relative pb-20 pt-14 sm:pt-16">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                Teste ao vivo antes de contratar
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
                Sua atendente virtual no{" "}
                <span className="bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#FACC15] bg-clip-text text-transparent">
                  WhatsApp
                </span>
                , integrada à sua agenda.
              </h1>

              <p className="mt-4 max-w-xl text-base font-normal leading-relaxed text-zinc-300">
                Escolha um segmento abaixo, mande uma mensagem no simulador e
                veja a agenda atualizar em tempo real. Quando contratar, fazemos
                uma entrevista rápida e entregamos tudo com a cara da sua marca.
              </p>

              {/* 4 Tiles Glassmórficos estilo os ícones da imagem */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div
                  title="WhatsApp Business"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white backdrop-blur transition hover:border-white/35"
                >
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div
                  title="Google Agenda"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white backdrop-blur transition hover:border-white/35"
                >
                  <CalendarCheck className="h-5 w-5" />
                </div>
                <div
                  title="IA Sob Medida"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white backdrop-blur transition hover:border-white/35"
                >
                  <Bot className="h-5 w-5" />
                </div>
                <div
                  title="100% White-Label"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-[#FB923C] backdrop-blur transition hover:border-[#F97316]/60"
                >
                  <ShieldCheck className="h-5 w-5" />
                </div>

                <a
                  href="#simulador"
                  className="ml-0 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#F97316]/25 transition hover:brightness-110 sm:ml-2"
                >
                  Testar Simulador
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Card Flutuante estilo "New Demos 18+" com brilho laranja/roxo */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-white/[0.09] via-white/[0.03] to-[#F97316]/20 p-7 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="bg-gradient-to-r from-[#C084FC] to-[#38BDF8] bg-clip-text text-xs font-bold uppercase tracking-widest text-transparent">
                    Demos Prontas
                  </span>
                  <Layers className="h-5 w-5 text-zinc-300" />
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-6xl font-extrabold tracking-tight text-white">
                    5<sup className="text-3xl text-[#F97316]">+</sup>
                  </span>
                  <span className="text-sm font-medium text-zinc-300">
                    nichos configurados para testar agora
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-xs">
                  <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                    <p className="text-zinc-400">Atendimento</p>
                    <p className="mt-0.5 font-bold text-white">24h por dia</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                    <p className="text-zinc-400">Entrega</p>
                    <p className="mt-0.5 font-bold text-[#FB923C]">
                      100% White-Label
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="simulador">
            <InteractiveShowroom />
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section
        id="como-funciona"
        className="relative border-t border-white/10 bg-black/30 py-20 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Da demonstração ao seu WhatsApp em{" "}
              <span className="text-[#F97316]">3 passos</span>
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Sem precisar configurar sistemas complexos sozinho.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md transition hover:border-[#7C3AED]/60">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#7C3AED]/20 text-[#C084FC]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">
                1. Você testa o modelo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Experimente o simulador acima escolhendo o nicho mais próximo do
                seu atendimento para sentir como seus clientes serão atendidos.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md transition hover:border-[#3B82F6]/60">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#60A5FA]">
                <ClipboardList className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">
                2. Entrevista rápida
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Coletamos seus serviços, durações, horários, regras de
                cancelamento, tom de voz e perguntas essenciais do seu negócio.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md transition hover:border-[#F97316]/60">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F97316]/20 text-[#FB923C]">
                <Rocket className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">
                3. Entrega sob medida
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Conectamos ao seu WhatsApp Business e Google Agenda. Para o seu
                cliente, tudo funciona 100% com o nome e a cara da sua empresa.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <CalendarCheck className="h-4 w-4 text-[#F97316]" />
              <span>Iterum Studio • Plataforma de Atendimento Inteligente</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/termos" className="hover:text-white hover:underline">
                Termos de Uso
              </Link>
              <Link href="/privacidade" className="hover:text-white hover:underline">
                Privacidade (LGPD)
              </Link>
              <span>WhatsApp Business + Google Agenda</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
