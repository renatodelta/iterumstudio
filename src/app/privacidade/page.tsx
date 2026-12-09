import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidade (LGPD) — Iterum Studio",
  description:
    "Política de Privacidade e Proteção de Dados (LGPD) do Iterum Studio: papéis de Controlador e Operador, suboperadores, segurança e direitos dos titulares.",
};

export const PRIVACY_VERSION = "2026-12-08";

export default function PrivacidadePage() {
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
            Versão {PRIVACY_VERSION}
          </span>
        </div>

        <header className="mt-8 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <Lock className="h-3.5 w-3.5" />
            Conformidade LGPD (Lei nº 13.709/2018)
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Política de Privacidade e Proteção de Dados
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Esta Política explica como o <strong className="text-zinc-200">Iterum Studio</strong> coleta, utiliza,
            armazena e protege dados pessoais em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº
            13.709/2018) e o Marco Civil da Internet (Lei nº 12.965/2014).
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-zinc-300">
          <section className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-lg font-bold text-white">1. Papéis na LGPD: Controlador vs. Operador</h2>
            <p>Para total transparência, distinguimos dois fluxos de dados na plataforma:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-white">Dados do Contratante (você, profissional ou empresa):</strong> quando você
                se cadastra, acessa o painel e contrata um plano, o{" "}
                <strong className="text-white">Iterum Studio atua como Controlador</strong> desses dados cadastrais e de
                faturamento.
              </li>
              <li>
                <strong className="text-white">Dados dos seus clientes, alunos ou pacientes finais:</strong> quando seus
                clientes interagem via WhatsApp ou são cadastrados na agenda,{" "}
                <strong className="text-white">você (Contratante) é o Controlador</strong> e o{" "}
                <strong className="text-white">Iterum Studio atua estritamente como Operador</strong>, processando os
                dados apenas para executar os agendamentos e confirmações sob sua orientação.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. Quais Dados Coletamos e Finalidade</h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-white">Cadastro e conta do Contratante:</strong> nome, nome do negócio,
                e-mail, telefone/WhatsApp, segmento de atuação, senha (armazenada com hash criptográfico) e registro de
                aceite destes documentos (data, versão e IP).
              </li>
              <li>
                <strong className="text-white">Configuração operacional e credenciais:</strong> serviços, horários,
                preferências da assistente e tokens de integração (como WhatsApp Cloud API), protegidos por criptografia
                em repouso.
              </li>
              <li>
                <strong className="text-white">Dados mínimos de agendamento (clientes finais):</strong> nome, telefone,
                serviço escolhido, data/horário e mensagens recentes necessárias para concluir o atendimento.
              </li>
              <li>
                <strong className="text-white">Faturamento:</strong> dados necessários para processar assinaturas e
                cobranças diretamente pelo gateway <strong className="text-white">Asaas</strong> (o Iterum Studio não
                armazena dados completos de cartão de crédito).
              </li>
              <li>
                <strong className="text-white">Logs e métricas:</strong> endereço IP, user-agent de sessão e eventos de
                conversão/navegação para segurança, prevenção a fraudes e melhoria do serviço.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Minimização de Dados e Vertical Saúde</h2>
            <p>
              Adotamos o princípio da minimização de dados (art. 6º, III da LGPD). O Iterum Studio{" "}
              <strong className="text-white">
                não é um prontuário eletrônico e não coleta nem armazena diagnósticos, exames ou histórico clínico
              </strong>
              . Na vertical Saúde, a assistente virtual é instruída a manter sigilo, não solicitar detalhes clínicos
              sensíveis e coletar apenas o estritamente necessário para agendar a sessão.
            </p>
            <p>
              Além disso, o contexto enviado aos modelos de inteligência artificial é limitado às mensagens recentes da
              conversa (janela reduzida) para evitar exposição desnecessária de histórico.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">4. Compartilhamento com Suboperadores e Terceiros</h2>
            <p>
              Não vendemos nem alugamos dados pessoais. Para operar o serviço, compartilhamos dados estritamente
              necessários com provedores de infraestrutura e tecnologia (suboperadores):
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-white">Meta Platforms (WhatsApp Cloud API):</strong> transmissão das mensagens
                entre o número conectado e o cliente final;
              </li>
              <li>
                <strong className="text-white">Provedores de Inteligência Artificial (LLM):</strong> processamento de
                linguagem natural para gerar respostas de agendamento;
              </li>
              <li>
                <strong className="text-white">Asaas Gestão Financeira S.A.:</strong> processamento de assinaturas,
                boletos, Pix e cartões;
              </li>
              <li>
                <strong className="text-white">Provedores de hospedagem, banco de dados e analytics:</strong>{" "}
                armazenamento seguro em nuvem e mensuração de tráfego/campanhas (como Meta Pixel / Conversions API).
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">5. Segurança e Isolamento Multi-tenant</h2>
            <p>
              Aplicamos medidas técnicas e administrativas para proteger os dados contra acessos não autorizados, perda
              ou alteração, incluindo: comunicação criptografada via HTTPS/TLS, isolamento lógico por organização (
              <code className="text-zinc-200">business_id</code>) com restrições no banco de dados, criptografia de
              chaves e tokens de terceiros, cookies de sessão seguros (<code className="text-zinc-200">HttpOnly</code>) e
              limitação de taxa de requisições (rate limiting).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">6. Retenção e Exclusão</h2>
            <p>
              Os dados são mantidos enquanto a conta estiver ativa ou pelo prazo necessário para cumprimento de
              obrigações legais, fiscais, regulatórias (incluindo guarda de registros prevista no Marco Civil da
              Internet) e exercício regular de direitos em processos judiciais ou administrativos. Após o encerramento da
              conta, os dados operacionais são excluídos ou anonimizados dentro de prazos razoáveis.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">7. Direitos dos Titulares (Art. 18 da LGPD)</h2>
            <p>
              Você pode solicitar, a qualquer momento: confirmação da existência de tratamento, acesso aos dados,
              correção de dados incompletos ou desatualizados, portabilidade, eliminação de dados tratados com
              consentimento e informações sobre compartilhamento.
            </p>
            <p>
              Quando a solicitação partir de um cliente/paciente final de um Contratante, o pedido deve ser direcionado
              ao respectivo Contratante (Controlador), que conta com o suporte do Iterum Studio (Operador) para
              atendimento.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-6">
            <h2 className="text-lg font-bold text-white">8. Encarregado pelo Tratamento de Dados (DPO)</h2>
            <p>
              Para exercer seus direitos ou tirar dúvidas sobre esta Política de Privacidade, entre em contato com nosso
              canal de privacidade pelo e-mail:{" "}
              <a href="mailto:contato@iterumstudio.app" className="font-semibold text-[#FB923C] underline">
                contato@iterumstudio.app
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
