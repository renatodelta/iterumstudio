import { InteractiveShowroom } from "@/components/demo/InteractiveShowroom";
import { CalendarCheck, ClipboardList, MessageCircle, Rocket } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 font-bold text-zinc-950">
              IS
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-white">
                Iterum Studio
              </span>
              <span className="ml-2 hidden rounded-full border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[11px] text-zinc-400 sm:inline-block">
                Automação de Atendimento & Agenda
              </span>
            </div>
          </div>

          <a
            href="#como-funciona"
            className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            Quero no meu negócio
          </a>
        </div>
      </header>

      {/* Hero + Demo Interativa */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            Teste ao vivo antes de contratar
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Sua atendente virtual no WhatsApp, integrada à sua agenda.
          </h1>
          <p className="mt-4 text-base text-zinc-400">
            Escolha um segmento abaixo, mande uma mensagem no simulador e veja a
            agenda sendo atualizada em tempo real. Quando contratar, fazemos uma
            entrevista rápida e formatamos tudo com a identidade do seu negócio.
          </p>
        </div>

        <InteractiveShowroom />
      </section>

      {/* Como funciona o modelo Iterum Studio */}
      <section
        id="como-funciona"
        className="border-t border-zinc-900 bg-zinc-900/30 py-16"
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Da demonstração ao seu WhatsApp em 3 passos
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Sem precisar configurar sistemas complexos sozinho.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                1. Você testa o modelo
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Experimente o simulador acima escolhendo o nicho mais próximo do
                seu atendimento para sentir como seus clientes serão atendidos.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <ClipboardList className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                2. Entrevista rápida
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Coletamos seus serviços, durações, horários, regras de
                cancelamento, tom de voz e perguntas essenciais do seu negócio.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <Rocket className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-white">
                3. Entrega sob medida
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Conectamos ao seu WhatsApp Business e Google Agenda. Para o seu
                cliente, tudo funciona 100% com o nome e a cara da sua empresa.
              </p>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-2 text-xs text-zinc-500">
            <CalendarCheck className="h-4 w-4 text-emerald-500" />
            <span>Iterum Studio • Plataforma de Atendimento Inteligente</span>
          </div>
        </div>
      </section>
    </main>
  );
}
