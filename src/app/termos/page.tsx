import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Termos de Uso — Iterum Studio",
  description:
    "Termos de Uso, condições de assinatura, limites da assistente virtual com IA e responsabilidades LGPD do Iterum Studio.",
};

export const TERMS_VERSION = "2026-12-08";

export default function TermosPage() {
  return (
    <main className="min-h-screen bg-[#080B18] px-4 py-12 text-zinc-200 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para o início
          </Link>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-zinc-400">
            Versão {TERMS_VERSION}
          </span>
        </div>

        <header className="mt-8 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-3 py-1 text-xs font-semibold text-[#FB923C]">
            <FileText className="h-3.5 w-3.5" />
            Documento Jurídico
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Termos de Uso e Condições Gerais
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Estes Termos regulam o acesso e a utilização da plataforma{" "}
            <strong className="text-zinc-200">Iterum Studio</strong> ({" "}
            <code className="text-zinc-300">iterumstudio.app</code>), software como serviço (SaaS) de gestão de
            agendamentos e atendimento automatizado via WhatsApp com inteligência artificial.
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-zinc-300">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. Aceite e Elegibilidade</h2>
            <p>
              Ao criar uma conta, iniciar o período de teste gratuito ou contratar qualquer plano do Iterum Studio, o
              usuário ou pessoa jurídica (<strong className="text-white">&ldquo;Contratante&rdquo;</strong>) declara ter
              capacidade civil e poderes para aceitar integralmente estes Termos e a{" "}
              <Link href="/privacidade" className="font-semibold text-[#FB923C] underline hover:text-white">
                Política de Privacidade
              </Link>
              . Caso não concorde com qualquer disposição, não utilize a plataforma.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. Objeto e Funcionamento da Plataforma</h2>
            <p>
              O Iterum Studio disponibiliza ferramentas de agendamento online, gestão de horários, serviços,
              profissionais e uma assistente virtual baseada em inteligência artificial (por padrão denominada{" "}
              <strong className="text-white">&ldquo;Sofia&rdquo;</strong>, personalizável pelo Contratante) para
              integração com a WhatsApp Cloud API.
            </p>
            <p>
              O sistema opera em arquitetura multi-tenant com isolamento lógico de dados por conta, adaptado às regras
              operacionais das verticais de Beleza &amp; Estética, Educação &amp; Aulas e Saúde Autônoma.
            </p>
          </section>

          <section className="space-y-3 rounded-2xl border border-amber-500/25 bg-amber-500/5 p-5">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <ShieldAlert className="h-5 w-5 text-amber-400" />
              3. Limites da Inteligência Artificial e Vertical Saúde
            </h2>
            <p>
              A assistente virtual é uma ferramenta de <strong className="text-white">apoio operacional</strong> destinada
              exclusivamente a agendamento, remarcação, cancelamento, triagem básica e esclarecimento de informações
              administrativas cadastradas pelo Contratante (serviços, durações, preços e horários).
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-zinc-300">
              <li>
                <strong className="text-white">Revisão obrigatória:</strong> o Contratante é o único responsável por
                conferir e manter atualizados os serviços, valores, durações, regras de antecedência e respostas
                configuradas na plataforma.
              </li>
              <li>
                <strong className="text-white">Proibição de uso clínico ou emergencial:</strong> na vertical de Saúde ou
                em qualquer atendimento correlato, a assistente virtual{" "}
                <strong className="text-white">
                  não realiza diagnósticos, não prescreve tratamentos, não interpreta sintomas e não substitui
                  atendimento médico, psicológico ou profissional
                </strong>
                . A plataforma não deve ser utilizada para triagem de urgências ou emergências médicas.
              </li>
              <li>
                <strong className="text-white">Natureza probabilística:</strong> modelos de linguagem podem gerar
                imprecisões pontuais; o Contratante compromete-se a monitorar sua agenda e disponibilizar canal de
                atendimento humano sempre que necessário.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">4. Período de Teste, Planos, Cobrança e Cancelamento</h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-white">Teste gratuito (Trial):</strong> novos cadastros têm direito a 7 (sete)
                dias corridos de teste gratuito sem necessidade de cartão de crédito. Ao término do período, a
                continuidade depende da escolha e pagamento de um plano ativo.
              </li>
              <li>
                <strong className="text-white">Planos e pagamento:</strong> as assinaturas (Solo, Estúdio e Clínica) são
                cobradas de forma recorrente e antecipada por meio do gateway de pagamentos{" "}
                <strong className="text-white">Asaas</strong>, conforme valores vigentes na página de planos no momento
                da contratação.
              </li>
              <li>
                <strong className="text-white">Inadimplência:</strong> o não pagamento na data de vencimento poderá
                acarretar suspensão temporária das funcionalidades de agendamento e atendimento automatizado até a
                regularização.
              </li>
              <li>
                <strong className="text-white">Cancelamento sem fidelidade:</strong> o Contratante pode cancelar a
                assinatura a qualquer momento antes da próxima renovação, mantendo o acesso até o fim do ciclo já pago.
                Para contratações realizadas online por pessoa física ou enquadradas no Código de Defesa do Consumidor,
                aplica-se o direito de arrependimento em até 7 (sete) dias corridos da primeira contratação paga.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">5. WhatsApp Cloud API, Boas Práticas e Uso Aceitável</h2>
            <p>
              Para utilizar o atendimento via WhatsApp, o Contratante compromete-se a cumprir integralmente as{" "}
              <strong className="text-white">Políticas Comerciais e de Mensageria da Meta</strong>, bem como a legislação
              brasileira aplicável. É expressamente proibido:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Enviar spam, mensagens em massa não solicitadas ou conteúdo enganoso, ilícito ou ofensivo;</li>
              <li>
                Disparar lembretes ou confirmações sem que o cliente/aluno/paciente final tenha fornecido seu contato de
                forma legítima e informado quanto ao atendimento automatizado;
              </li>
              <li>
                Tentar contornar limites de segurança, explorar vulnerabilidades, acessar dados de outros usuários
                (tenants) ou realizar engenharia reversa da plataforma.
              </li>
            </ul>
            <p>
              O descumprimento destas regras pode resultar em suspensão imediata da conta, sem prejuízo de eventual
              bloqueio do número pela própria Meta.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">6. Proteção de Dados (LGPD)</h2>
            <p>
              No tratamento de dados pessoais de clientes, alunos ou pacientes inseridos na plataforma ou recebidos via
              WhatsApp, o <strong className="text-white">Contratante atua como Controlador</strong> e o{" "}
              <strong className="text-white">Iterum Studio atua estritamente como Operador</strong>, nos termos da Lei
              nº 13.709/2018 (LGPD) e conforme detalhado na{" "}
              <Link href="/privacidade" className="font-semibold text-[#FB923C] underline hover:text-white">
                Política de Privacidade
              </Link>
              .
            </p>
            <p>
              O Contratante declara que possui base legal adequada para tratar os dados de seus clientes e isenta o
              Iterum Studio de responsabilidade decorrente de coleta irregular, ausência de consentimento ou inserção de
              dados clínicos sensíveis em campos livres.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">7. Disponibilidade e Limitação de Responsabilidade</h2>
            <p>
              O Iterum Studio emprega esforços razoáveis para manter a plataforma disponível e segura, mas não garante
              operação ininterrupta ou livre de falhas externas. O Iterum Studio não se responsabiliza por:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                Indisponibilidades, alterações de regras, bloqueios de conta ou atrasos causados por serviços de
                terceiros (Meta/WhatsApp, provedores de IA, gateway Asaas, operadoras de telefonia ou internet);
              </li>
              <li>Lucros cessantes, perda de oportunidade comercial ou danos indiretos decorrentes de falhas externas;</li>
              <li>Informações incorretas cadastradas pelo próprio Contratante.</li>
            </ul>
            <p>
              Na máxima extensão permitida pela lei brasileira, a responsabilidade total agregada do Iterum Studio por
              quaisquer danos comprovadamente causados ao Contratante fica limitada ao montante efetivamente pago pelo
              Contratante à plataforma nos <strong className="text-white">3 (três) meses</strong> imediatamente
              anteriores ao evento.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">8. Propriedade Intelectual e Alterações</h2>
            <p>
              Todo o código-fonte, marca, interface, fluxos e prompts base do Iterum Studio pertencem exclusivamente à
              operadora da plataforma. Os dados cadastrados pelo Contratante pertencem ao Contratante. Estes Termos
              podem ser atualizados periodicamente, com aviso prévio na plataforma ou por e-mail em caso de mudanças
              relevantes.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-6">
            <h2 className="text-lg font-bold text-white">9. Contato e Foro</h2>
            <p>
              Dúvidas jurídicas, solicitações contratuais ou suporte podem ser enviados para{" "}
              <a href="mailto:contato@iterumstudio.app" className="font-semibold text-[#FB923C] underline">
                contato@iterumstudio.app
              </a>
              . Fica eleito o foro da legislação brasileira aplicável, observadas as regras imperativas de competência
              quando aplicável o Código de Defesa do Consumidor.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
