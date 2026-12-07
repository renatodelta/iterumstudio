import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";
import {
  ArrowUpRight,
  CalendarCheck,
  ClipboardList,
  Layers,
  MessageCircle,
  Rocket,
  ShieldCheck,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F5F4F1] p-2.5 text-[#4B535D] sm:p-5">
      {/* Shell Arquitetônico com Borda Arredondada (estilo Archivue) */}
      <div className="mx-auto max-w-[1360px] overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(18,28,39,0.12)]">
        {/* Top Utility Bar (#796F51 primary-dark) */}
        <div className="bg-[#796F51] px-5 py-2.5 text-xs text-white/90 sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-[#DFCD95]" />
                Atendimento White-Label sob medida
              </span>
              <span className="hidden text-white/60 sm:inline">•</span>
              <span className="hidden text-white/80 sm:inline">
                WhatsApp Business + Google Agenda
              </span>
            </div>
            <a
              href="#simulador"
              className="font-semibold uppercase tracking-wider text-[#DFCD95] transition hover:text-white"
            >
              Demonstração Ao Vivo
            </a>
          </div>
        </div>

        {/* Hero Escuro Arquitetônico (#121C27 darker) */}
        <section className="relative bg-[#121C27] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(202,160,92,0.18),_transparent_55%)]"
          />

          {/* Navbar dentro do Hero */}
          <header className="relative border-b border-white/10 px-5 py-5 sm:px-10">
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#CAA05C] font-[family-name:var(--font-franklin)] text-sm font-extrabold text-[#121C27]">
                  IS
                </div>
                <div>
                  <span className="font-[family-name:var(--font-franklin)] text-lg font-bold tracking-tight text-white">
                    Iterum <span className="text-[#CAA05C]">Studio</span>
                  </span>
                  <p className="text-[11px] uppercase tracking-widest text-[#A6B0BA]">
                    Atendimento Inteligente
                  </p>
                </div>
              </div>

              <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-widest text-[#CBD1D6] md:flex">
                <a href="#simulador" className="transition hover:text-[#CAA05C]">
                  Simulador
                </a>
                <a href="#como-funciona" className="transition hover:text-[#CAA05C]">
                  Processo
                </a>
                <a href="#diferenciais" className="transition hover:text-[#CAA05C]">
                  White-Label
                </a>
              </nav>

              <a
                href="#como-funciona"
                className="inline-flex items-center gap-2 rounded-lg bg-[#CAA05C] px-4 py-2.5 font-[family-name:var(--font-franklin)] text-xs font-bold uppercase tracking-wider text-[#121C27] transition hover:bg-[#DFCD95]"
              >
                Quero no meu negócio
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </header>

          {/* Conteúdo do Hero Split */}
          <div className="relative grid items-center gap-10 px-5 py-14 sm:px-10 sm:py-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#CAA05C]/35 bg-[#CAA05C]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#DFCD95]">
                Arquitetura de Atendimento
              </span>

              <h1 className="mt-5 font-[family-name:var(--font-franklin)] text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
                Sua atendente virtual no WhatsApp,{" "}
                <span className="text-[#CAA05C]">integrada à sua agenda.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A6B0BA]">
                Escolha um segmento abaixo, envie uma mensagem no simulador e
                veja a agenda sendo atualizada em tempo real. Quando contratar,
                fazemos uma entrevista rápida e formatamos tudo com a identidade
                do seu negócio.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#simulador"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#CAA05C] px-6 py-3.5 font-[family-name:var(--font-franklin)] text-xs font-bold uppercase tracking-widest text-[#121C27] transition hover:bg-[#DFCD95]"
                >
                  Testar Simulador
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#como-funciona"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 font-[family-name:var(--font-franklin)] text-xs font-semibold uppercase tracking-widest text-white transition hover:border-[#CAA05C] hover:text-[#DFCD95]"
                >
                  Entender Etapas
                </a>
              </div>
            </div>

            {/* Painel Arquitetônico de Métricas/Resumo */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-white/10 bg-[#202A34]/80 p-6 backdrop-blur">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#CAA05C]">
                      Estrutura Sob Medida
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-franklin)] text-lg font-bold text-white">
                      Pronto para o seu nicho
                    </p>
                  </div>
                  <Layers className="h-6 w-6 text-[#CAA05C]" />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-[#121C27] p-4">
                    <p className="font-[family-name:var(--font-franklin)] text-2xl font-bold text-[#CAA05C]">
                      05
                    </p>
                    <p className="mt-1 text-xs text-[#A6B0BA]">
                      Segmentos prontos para testar agora
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#121C27] p-4">
                    <p className="font-[family-name:var(--font-franklin)] text-2xl font-bold text-white">
                      100%
                    </p>
                    <p className="mt-1 text-xs text-[#A6B0BA]">
                      White-label com a sua marca
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#CBD1D6]">
                  Triagem automática, regras de cancelamento, duração de cada
                  serviço e confirmação em tempo real no seu WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Seção do Simulador em Fundo Stone/Alabaster (#F5F4F1) */}
        <section
          id="simulador"
          className="bg-[#F5F4F1] px-5 py-16 sm:px-10 sm:py-20"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#796F51]">
                Showroom Interativo
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-franklin)] text-2xl font-bold tracking-tight text-[#202A34] sm:text-4xl">
                Experimente o atendimento na prática
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#4B535D]">
              Selecione um dos nichos abaixo e simule um agendamento real para
              ver os horários bloqueando na hora.
            </p>
          </div>

          <InteractiveShowroom />
        </section>

        {/* Como Funciona — Grid Arquitetônico Branco */}
        <section
          id="como-funciona"
          className="border-t border-[#E5E7EB] bg-white px-5 py-16 sm:px-10 sm:py-20"
        >
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#CAA05C]">
                Metodologia
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-franklin)] text-2xl font-bold tracking-tight text-[#202A34] sm:text-4xl">
                Da demonstração ao seu WhatsApp em 3 passos
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#4B535D]">
              Sem precisar configurar sistemas complexos sozinho.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F8F9] p-7 transition hover:border-[#CAA05C]">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-[family-name:var(--font-franklin)] text-3xl font-bold text-[#CAA05C]">
                  01
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#202A34] text-[#CAA05C]">
                  <MessageCircle className="h-5 w-5" />
                </div>
              </div>
              <h3 className="font-[family-name:var(--font-franklin)] text-lg font-bold text-[#202A34]">
                Você testa o modelo
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B535D]">
                Experimente o simulador acima escolhendo o nicho mais próximo do
                seu atendimento para sentir como seus clientes serão atendidos.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F8F9] p-7 transition hover:border-[#CAA05C]">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-[family-name:var(--font-franklin)] text-3xl font-bold text-[#CAA05C]">
                  02
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#202A34] text-[#CAA05C]">
                  <ClipboardList className="h-5 w-5" />
                </div>
              </div>
              <h3 className="font-[family-name:var(--font-franklin)] text-lg font-bold text-[#202A34]">
                Entrevista rápida
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B535D]">
                Coletamos seus serviços, durações, horários, regras de
                cancelamento, tom de voz e perguntas essenciais do seu negócio.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F8F9] p-7 transition hover:border-[#CAA05C]">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-[family-name:var(--font-franklin)] text-3xl font-bold text-[#CAA05C]">
                  03
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#202A34] text-[#CAA05C]">
                  <Rocket className="h-5 w-5" />
                </div>
              </div>
              <h3 className="font-[family-name:var(--font-franklin)] text-lg font-bold text-[#202A34]">
                Entrega sob medida
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B535D]">
                Conectamos ao seu WhatsApp Business e Google Agenda. Para o seu
                cliente, tudo funciona 100% com o nome e a cara da sua empresa.
              </p>
            </div>
          </div>
        </section>

        {/* Footer Arquitetônico (#121C27 darker) */}
        <footer
          id="diferenciais"
          className="bg-[#121C27] px-5 py-10 text-white sm:px-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <CalendarCheck className="h-5 w-5 text-[#CAA05C]" />
              <span className="font-[family-name:var(--font-franklin)] text-sm font-semibold">
                Iterum Studio • Plataforma de Atendimento Inteligente
              </span>
            </div>
            <span className="text-xs uppercase tracking-widest text-[#A6B0BA]">
              Arquitetura White-Label • WhatsApp &amp; Agenda
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}
