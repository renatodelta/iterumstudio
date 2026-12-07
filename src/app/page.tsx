import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";
import {
  CalendarCheck,
  ClipboardList,
  Layers,
  MessageCircle,
  Plus,
  Rocket,
  Sparkles,
  Zap,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#141414] text-white">
      {/* Linhas verticais sutis de fundo (estilo Floka) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 mx-auto grid max-w-6xl grid-cols-4 px-4 sm:px-6"
      >
        <div className="border-x border-white/[0.04]" />
        <div className="border-r border-white/[0.04]" />
        <div className="border-r border-white/[0.04]" />
        <div className="border-r border-white/[0.04]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#141414]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          {/* Logo esquerda */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-xs font-extrabold tracking-tight text-[#141414]">
              IS
            </div>
            <span className="text-base font-bold tracking-tight text-white">
              Iterum Studio
            </span>
          </div>

          {/* Nav centralizada */}
          <nav className="hidden items-center gap-8 text-xs font-medium text-zinc-400 md:flex">
            <a href="#simulador" className="transition hover:text-white">
              Simulador
            </a>
            <a href="#como-funciona" className="transition hover:text-white">
              Como funciona
            </a>
            <a href="#recursos" className="transition hover:text-white">
              White-label
            </a>
          </nav>

          {/* Botão circular + GET / QUERO */}
          <a
            href="#como-funciona"
            className="group inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:text-[#22E55A]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141414] transition group-hover:scale-105 group-hover:bg-[#22E55A]">
              <Plus className="h-4 w-4 stroke-[2.5]" />
            </span>
            <span className="hidden sm:inline">Quero no meu negócio</span>
          </a>
        </div>
      </header>

      {/* Hero Centralizado estilo Floka */}
      <section className="relative pb-20 pt-14 sm:pt-20">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            {/* Ícone central azul com ponto verde */}
            <div className="relative mx-auto mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38BDF8] to-[#2563EB] shadow-lg shadow-blue-500/25">
              <MessageCircle className="h-6 w-6 text-white" />
              <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-[#141414] bg-[#22E55A]" />
            </div>

            <h1 className="text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl sm:leading-[1.08]">
              <span className="block bg-gradient-to-r from-[#22E55A] via-[#0EA5E9] to-[#2563EB] bg-clip-text text-transparent">
                Atendente Virtual
              </span>
              Para Automatizar Seu WhatsApp &amp; Lotar Sua Agenda
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Escolha um segmento abaixo, mande uma mensagem no simulador e
              veja a agenda atualizar em tempo real. Quando contratar, fazemos
              uma entrevista rápida e entregamos tudo sob medida.
            </p>

            {/* 3 badges horizontais estilo Figma / GenZ Type / Bento Sections */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-left sm:gap-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#1C1C1E] text-[#38BDF8]">
                  <Zap className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">IA em Tempo Real</p>
                  <p className="text-[11px] text-zinc-500">
                    Resposta imediata 24/7
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#1C1C1E] text-[#22E55A]">
                  <CalendarCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Agenda Integrada</p>
                  <p className="text-[11px] text-zinc-500">
                    Sincronização automática
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#1C1C1E] text-[#FACC15]">
                  <Layers className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">100% White-Label</p>
                  <p className="text-[11px] text-zinc-500">
                    Com a cara do seu negócio
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div id="simulador">
            <InteractiveShowroom />
          </div>
        </div>
      </section>

      {/* Bento Section: Como funciona */}
      <section
        id="como-funciona"
        className="relative border-t border-white/[0.06] bg-[#18181A]/70 py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1C1C1E] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#22E55A]">
              <Sparkles className="h-3 w-3" />
              Bento Onboarding
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              Da demonstração ao seu WhatsApp em 3 passos
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Sem precisar configurar sistemas complexos sozinho.
            </p>
          </div>

          <div id="recursos" className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#1C1C1E] p-7 transition hover:border-[#22E55A]/40">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#22E55A]/15 text-[#22E55A]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-zinc-500">01</span>
              </div>
              <h3 className="text-base font-bold text-white">
                Você testa o modelo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Experimente o simulador acima escolhendo o nicho mais próximo do
                seu atendimento para sentir como seus clientes serão atendidos.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#1C1C1E] p-7 transition hover:border-[#38BDF8]/40">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-zinc-500">02</span>
              </div>
              <h3 className="text-base font-bold text-white">
                Entrevista rápida
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Coletamos seus serviços, durações, horários, regras de
                cancelamento, tom de voz e perguntas essenciais do seu negócio.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#1C1C1E] p-7 transition hover:border-[#FACC15]/40">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FACC15]/15 text-[#FACC15]">
                  <Rocket className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-zinc-500">03</span>
              </div>
              <h3 className="text-base font-bold text-white">
                Entrega sob medida
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Conectamos ao seu WhatsApp Business e Google Agenda. Para o seu
                cliente, tudo funciona 100% com o nome e a cara da sua empresa.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-zinc-500">
            <div className="flex items-center gap-2">
              <CalendarCheck className="h-4 w-4 text-[#22E55A]" />
              <span>Iterum Studio • Plataforma de Atendimento Inteligente</span>
            </div>
            <span>WhatsApp Business + Google Agenda • White-label</span>
          </div>
        </div>
      </section>
    </main>
  );
}
