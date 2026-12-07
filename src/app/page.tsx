import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";
import { ArrowRight, CalendarCheck, ClipboardList, MessageCircle, Rocket } from "lucide-react";

function BrandArch({ className = "h-3.5 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 14C3 7.92487 7.92487 3 14 3C20.0751 3 25 7.92487 25 14"
        stroke="#009975"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-[#11181C]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#E3EAE8] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#009975] text-sm font-extrabold tracking-tight text-white shadow-sm">
              IS
            </div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col">
                <BrandArch className="h-2.5 w-5" />
                <span className="text-lg font-extrabold tracking-tight text-[#11181C]">
                  Iterum <span className="text-[#009975]">Studio</span>
                </span>
              </div>
              <span className="hidden border-l border-[#E3EAE8] pl-3 text-xs font-medium tracking-wide text-[#5A6665] sm:inline-block">
                Atendimento & Agenda Inteligente
              </span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="#simulador"
              className="hidden text-sm font-semibold text-[#5A6665] transition hover:text-[#009975] sm:inline-block"
            >
              Simulador
            </a>
            <a
              href="#como-funciona"
              className="hidden text-sm font-semibold text-[#5A6665] transition hover:text-[#009975] sm:inline-block"
            >
              Como funciona
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center gap-2 rounded-md bg-[#009975] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#007D5F]"
            >
              Quero no meu negócio
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero + Demo Interativa com bloco geométrico diagonal */}
      <section className="relative pb-20 pt-14 sm:pt-16">
        {/* Bloco geométrico teal diagonal inspirado no layout de referência */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 hidden h-[420px] w-[36%] bg-[#009975] lg:block"
          style={{ clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0% 100%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-24 hidden h-28 w-2 rounded-r-full bg-[#009975] lg:block"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-sm bg-[#E6F5F1] px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-[#007D5F]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#009975]" />
                Teste ao vivo antes de contratar
              </div>

              <div className="mt-5">
                <BrandArch className="mb-1.5 h-3.5 w-7" />
                <h1 className="text-3xl font-extrabold tracking-tight text-[#11181C] sm:text-5xl sm:leading-[1.12]">
                  Sua atendente{" "}
                  <span className="text-[#009975]">virtual no WhatsApp</span>,
                  integrada à sua agenda.
                </h1>
              </div>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5A6665]">
                Escolha um segmento abaixo, envie uma mensagem no simulador e
                veja a agenda sendo atualizada em tempo real. Quando contratar,
                fazemos uma entrevista rápida e formatamos tudo com a identidade
                do seu negócio.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#simulador"
                  className="inline-flex items-center gap-2 rounded-md bg-[#009975] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#007D5F]"
                >
                  Testar simulador agora
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#como-funciona"
                  className="inline-flex items-center gap-2 rounded-md border border-[#D4E0DC] bg-white px-5 py-3 text-sm font-semibold text-[#11181C] transition hover:border-[#009975] hover:text-[#009975]"
                >
                  Ver como funciona
                </a>
              </div>
            </div>

            {/* Card de destaque lateral sobre o bloco geométrico */}
            <div className="hidden lg:col-span-4 lg:block">
              <div className="relative rounded-xl border border-[#E3EAE8] bg-white p-6 shadow-[0_24px_60px_-15px_rgba(14,19,20,0.16)]">
                <span className="absolute right-0 top-6 h-8 w-1.5 rounded-l-full bg-[#009975]" />
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#009975]">
                  Entrega Sob Medida
                </p>
                <p className="mt-2 text-xl font-extrabold text-[#11181C]">
                  White-label completo
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#5A6665]">
                  Seu cliente conversa no seu WhatsApp com o nome, o tom de voz
                  e as regras exatas da sua empresa.
                </p>
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#E3EAE8] pt-4 text-center">
                  <div>
                    <p className="text-lg font-extrabold text-[#009975]">24/7</p>
                    <p className="text-[11px] text-[#5A6665]">Atendimento</p>
                  </div>
                  <div>
                    <p className="text-lg font-extrabold text-[#11181C]">5</p>
                    <p className="text-[11px] text-[#5A6665]">Nichos demo</p>
                  </div>
                  <div>
                    <p className="text-lg font-extrabold text-[#11181C]">3</p>
                    <p className="text-[11px] text-[#5A6665]">Passos</p>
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

      {/* Como funciona — Estilo editorial numerado (01. 02. 03.) */}
      <section
        id="como-funciona"
        className="border-t border-[#E3EAE8] bg-[#F6F9F8] py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <BrandArch className="mb-1.5 h-3.5 w-7" />
              <h2 className="text-2xl font-extrabold tracking-tight text-[#11181C] sm:text-4xl">
                Da demonstração ao seu{" "}
                <span className="text-[#009975]">WhatsApp em 3 passos</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#5A6665]">
              Sem precisar configurar sistemas complexos sozinho. Nós cuidamos
              da formatação completa para o seu negócio.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="relative rounded-xl border border-[#E3EAE8] bg-white p-7 shadow-sm transition hover:border-[#009975]/50 hover:shadow-md">
              <span className="absolute right-0 top-7 h-7 w-1 rounded-l-full bg-[#009975]" />
              <div className="mb-5 flex items-center justify-between">
                <span className="text-2xl font-extrabold text-[#009975]">
                  01.
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F5F1] text-[#009975]">
                  <MessageCircle className="h-5 w-5" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#11181C]">
                Você testa o modelo
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5A6665]">
                Experimente o simulador acima escolhendo o nicho mais próximo do
                seu atendimento para sentir como seus clientes serão atendidos.
              </p>
            </div>

            <div className="relative rounded-xl border border-[#E3EAE8] bg-white p-7 shadow-sm transition hover:border-[#009975]/50 hover:shadow-md">
              <span className="absolute right-0 top-7 h-7 w-1 rounded-l-full bg-[#009975]" />
              <div className="mb-5 flex items-center justify-between">
                <span className="text-2xl font-extrabold text-[#009975]">
                  02.
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F5F1] text-[#009975]">
                  <ClipboardList className="h-5 w-5" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#11181C]">
                Entrevista rápida
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5A6665]">
                Coletamos seus serviços, durações, horários, regras de
                cancelamento, tom de voz e perguntas essenciais do seu negócio.
              </p>
            </div>

            <div className="relative rounded-xl border border-[#E3EAE8] bg-white p-7 shadow-sm transition hover:border-[#009975]/50 hover:shadow-md">
              <span className="absolute right-0 top-7 h-7 w-1 rounded-l-full bg-[#009975]" />
              <div className="mb-5 flex items-center justify-between">
                <span className="text-2xl font-extrabold text-[#009975]">
                  03.
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F5F1] text-[#009975]">
                  <Rocket className="h-5 w-5" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#11181C]">
                Entrega sob medida
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5A6665]">
                Conectamos ao seu WhatsApp Business e Google Agenda. Para o seu
                cliente, tudo funciona 100% com o nome e a cara da sua empresa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Dark Contrast inspirada no slide escuro CAMP SITE */}
      <section className="bg-[#0E1314] px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-6xl border border-[#009975]/40 p-8 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <BrandArch className="mb-2 h-3.5 w-7" />
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                ITERUM <span className="text-[#009975]">STUDIO</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Atendimento virtual inteligente e gestão de agenda sob medida
                para profissionais liberais e negócios locais. Simples, elegante
                e 100% com a identidade da sua marca.
              </p>
            </div>

            <a
              href="#simulador"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#009975] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#007D5F]"
            >
              Testar outro segmento
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <CalendarCheck className="h-4 w-4 text-[#009975]" />
              <span>Iterum Studio • Plataforma de Atendimento Inteligente</span>
            </div>
            <span>WhatsApp Business + Google Agenda • White-label</span>
          </div>
        </div>
      </section>
    </main>
  );
}
