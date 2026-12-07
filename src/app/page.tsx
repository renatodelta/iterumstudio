import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";
import { CalendarCheck, ClipboardList, Crown, MessageCircle, Rocket } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#090807] text-[#F7F3EC]">
      {/* Header Centralizado estilo Ornato */}
      <header className="sticky top-0 z-30 border-b border-[#D4A85C]/15 bg-[#090807]/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-3 items-center px-4 py-4 sm:px-6">
          {/* Links esquerda */}
          <nav className="flex items-center gap-5 text-xs font-medium uppercase tracking-widest text-[#B5ABA0]">
            <a href="#simulador" className="transition hover:text-[#D4A85C]">
              Simulador
            </a>
            <a
              href="#como-funciona"
              className="hidden transition hover:text-[#D4A85C] sm:inline-block"
            >
              Como funciona
            </a>
          </nav>

          {/* Logo centralizado */}
          <div className="flex items-center justify-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4A85C] text-[#090807] shadow-sm">
              <Crown className="h-4 w-4" />
            </div>
            <span className="font-[family-name:var(--font-serif)] text-lg font-semibold tracking-wide text-[#F7F3EC] sm:text-xl">
              Iterum <span className="text-[#D4A85C]">Studio</span>
            </span>
          </div>

          {/* CTA direita */}
          <div className="flex items-center justify-end gap-3">
            <a
              href="#como-funciona"
              className="rounded-sm bg-[#D4A85C] px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-[#090807] transition hover:bg-[#E5C17B]"
            >
              Contratar
            </a>
          </div>
        </div>
      </header>

      {/* Hero Editorial Luxury + Simulador */}
      <section className="relative pb-20 pt-14 sm:pt-20">
        {/* Brilho dourado ambiente */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_at_top,_rgba(212,168,92,0.14),_transparent_65%)]"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="font-[family-name:var(--font-script)] text-2xl italic tracking-wide text-[#D4A85C] sm:text-3xl">
              Simples &amp; Sob Medida
            </p>

            <h1 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-semibold uppercase tracking-wide text-[#F7F3EC] sm:text-6xl sm:leading-[1.12]">
              A Elegância do{" "}
              <span className="text-[#D4A85C]">Atendimento</span> no WhatsApp
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#B5ABA0] sm:text-base">
              Escolha um segmento abaixo, envie uma mensagem no simulador e
              veja sua agenda atualizar em tempo real. Após contratar,
              formatamos tudo com a identidade exclusiva do seu negócio.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#simulador"
                className="rounded-sm bg-[#D4A85C] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#090807] shadow-lg shadow-[#D4A85C]/10 transition hover:bg-[#E5C17B]"
              >
                Testar Demonstração
              </a>
              <a
                href="#como-funciona"
                className="rounded-sm border border-[#D4A85C]/35 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F3EC] transition hover:border-[#D4A85C] hover:text-[#D4A85C]"
              >
                Conhecer Processo
              </a>
            </div>
          </div>

          <div id="simulador">
            <InteractiveShowroom />
          </div>
        </div>
      </section>

      {/* Como funciona — Estilo Boutique Luxury */}
      <section
        id="como-funciona"
        className="border-t border-[#D4A85C]/15 bg-[#0D0B09] py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-14 text-center">
            <p className="font-[family-name:var(--font-script)] text-2xl italic text-[#D4A85C]">
              Implantação Exclusiva
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-serif)] text-3xl font-semibold uppercase tracking-wide text-[#F7F3EC] sm:text-4xl">
              Da Demonstração ao Seu{" "}
              <span className="text-[#D4A85C]">WhatsApp</span>
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#B5ABA0]">
              Sem precisar configurar sistemas complexos sozinho. Cuidamos de
              cada detalhe em 3 etapas.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-[#D4A85C]/20 bg-[#12100E] p-7 transition hover:border-[#D4A85C]/50">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[#D4A85C]">
                  01.
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A85C]/30 bg-[#D4A85C]/10 text-[#D4A85C]">
                  <MessageCircle className="h-4 w-4" />
                </div>
              </div>
              <h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[#F7F3EC]">
                Você testa o modelo
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B5ABA0]">
                Experimente o simulador acima escolhendo o nicho mais próximo do
                seu atendimento para sentir como seus clientes serão atendidos.
              </p>
            </div>

            <div className="rounded-xl border border-[#D4A85C]/20 bg-[#12100E] p-7 transition hover:border-[#D4A85C]/50">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[#D4A85C]">
                  02.
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A85C]/30 bg-[#D4A85C]/10 text-[#D4A85C]">
                  <ClipboardList className="h-4 w-4" />
                </div>
              </div>
              <h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[#F7F3EC]">
                Entrevista rápida
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B5ABA0]">
                Coletamos seus serviços, durações, horários, regras de
                cancelamento, tom de voz e perguntas essenciais do seu negócio.
              </p>
            </div>

            <div className="rounded-xl border border-[#D4A85C]/20 bg-[#12100E] p-7 transition hover:border-[#D4A85C]/50">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[#D4A85C]">
                  03.
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A85C]/30 bg-[#D4A85C]/10 text-[#D4A85C]">
                  <Rocket className="h-4 w-4" />
                </div>
              </div>
              <h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[#F7F3EC]">
                Entrega sob medida
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B5ABA0]">
                Conectamos ao seu WhatsApp Business e Google Agenda. Para o seu
                cliente, tudo funciona 100% com o nome e a cara da sua empresa.
              </p>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4A85C]/15 pt-8 text-xs text-[#B5ABA0]">
            <div className="flex items-center gap-2">
              <CalendarCheck className="h-4 w-4 text-[#D4A85C]" />
              <span>Iterum Studio • Atendimento Inteligente White-Label</span>
            </div>
            <span className="uppercase tracking-widest text-[#D4A85C]/80">
              WhatsApp Business + Google Agenda
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
