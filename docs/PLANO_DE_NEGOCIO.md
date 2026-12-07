# Plano de Negócio & Execução Lean — Iterum Studio (`iterumstudio.app`)

**Plataforma SaaS Multi-Nicho de Automação de Agendamentos via WhatsApp**  
**Operação:** Solo + Desenvolvimento Assistido por IA (Anthropic) | **Meta de Lançamento:** 7 Dias (1 Semana)

---

## 1. Sumário Executivo e Tese de Posicionamento

O **Iterum Studio** é um sistema SaaS multi-tenant de agendamento, reagendamento e confirmação automatizada de atendimentos no WhatsApp, operado pela assistente virtual **Sofia** via WhatsApp Cloud API (stack: Next.js, TypeScript, Prisma e Vercel).

Para validar demanda comercial com velocidade sem duplicar engenharia, o projeto adota o modelo **Vitrine Segmentada + Motor Único**: o domínio principal `iterumstudio.app` atua como marca guarda-chuva institucional, enquanto landing pages dedicadas convertem tráfego isolado em três verticais de serviços recorrentes.

> **Princípio de Execução Solo:** Manter um único banco de dados e código-base no backend, variando apenas a nomenclatura da interface, o prompt de atendimento da assistente e a comunicação das páginas de entrada por vertical.

---

## 2. Arquitetura Comercial e das 3 Verticais

A seleção das três primeiras verticais prioriza profissionais autônomos e pequenos negócios onde o próprio prestador responde o WhatsApp enquanto trabalha, sofrendo perda imediata de clientes por demora no retorno ou prejuízo por faltas (*no-show*).

| Vertical / Rota | Perfil Ideal (ICP) | Dor Central & Proposta | Adaptação no Motor |
| :--- | :--- | :--- | :--- |
| **1. Beleza & Estética**<br>`/beleza` | Lash designers, sobrancelhas, esteticistas, manicures e barbearias (1 a 3 cadeiras). | Perde agendamentos enquanto atende com as mãos ocupadas; prejuízo com cadeira vazia. | **Termos:** Cliente / Serviço.<br>Soma automática de duração para serviços combinados. |
| **2. Educação & Aulas**<br>`/professores` | Professores particulares de idiomas, reforço escolar, música e tutores. | Desgaste diário negociando reposições de aulas, pacotes mensais e links de reunião. | **Termos:** Aluno / Aula.<br>Regra de antecedência mínima para cancelamento e reposição. |
| **3. Saúde Autônoma**<br>`/saude` | Psicólogos, terapeutas, nutricionistas e fonoaudiólogos de consultório solo. | Impossibilidade de responder novos pacientes durante sessões de 50 minutos. | **Termos:** Paciente / Sessão.<br>Tom acolhedor, lembretes discretos e recorrência semanal. |

---

## 3. Identidade da Atendente Virtual ("Sofia" + Personalização)

Para equilibrar força de marca na aquisição e senso de propriedade na retenção, o projeto adota uma regra dupla:

- **Da porta para fora (Marketing, LPs e Demo):** O nome padrão em todas as landing pages (`/beleza`, `/professores`, `/saude`), criativos e no número oficial de demonstração é sempre **Sofia**. Isso evita diluição de marca e mantém o fluxo comercial de demonstração unificado e enxuto.
- **Da porta para dentro (Produto / Conta do Assinante):** O assinante pode configurar o nome da própria assistente (`assistantName`, padrão `"Sofia"`), preenchido opcionalmente já no Wizard de onboarding e injetado dinamicamente no *system prompt* (`Você é ${assistantName}...`).
  - *Diretriz inicial:* Liberar a personalização do nome para todos os planos já no lançamento para reduzir atrito e aumentar a **ativação em 24h** (senso de dono no primeiro agendamento teste).

---

## 4. Estrutura de Planos e Monetização

A precificação posiciona o Iterum como ferramenta profissional acessível, onde recuperar um único atendimento perdido já paga a assinatura mensal inteira. O acesso inicial oferece **7 dias grátis sem cartão de crédito** (controlado por `trialEndsAt` no banco) para eliminar atrito no tráfego pago.

| Plano | Mensal | Oferta Fundadores | Escopo e Limites Operacionais |
| :--- | :--- | :--- | :--- |
| **Solo (Essencial)** | R$ 79,90/mês | R$ 59,90/mês | 1 agenda/profissional, Sofia 24/7 no WhatsApp, lembretes automáticos e até 250 agendamentos/mês. |
| **Estúdio / Equipe** | R$ 139,90/mês | R$ 109,90/mês | Até 4 agendas/profissionais, até 800 agendamentos/mês, personalização de tom de voz e relatórios. |
| **Clínica / Pro** | R$ 199,90/mês | R$ 159,90/mês | Até 10 agendas/profissionais, até 2.000 agendamentos/mês e suporte prioritário via WhatsApp. |

---

## 5. Diretrizes Operacionais para Execução Solo

- **Conexão do WhatsApp (Pragmatismo no Dia 1):** Utilizar um número central da Sofia no `iterumstudio.app` para demonstração instantânea nas landing pages. Para os primeiros assinantes, realizar onboarding assistido com checklist guiado antes de automatizar o *Embedded Signup* na fase de escala.
- **Gateway de Pagamento:** Integrar checkout hospedado de assinatura (Asaas ou Mercado Pago) escutando apenas três eventos essenciais via webhook idempotente: assinatura ativa (libera), pagamento atrasado (alerta) e cancelada (suspende).
- **Controle de Custos Variáveis:** Limitar o histórico de contexto enviado ao modelo de IA às últimas 6–8 mensagens da janela de atendimento e respeitar a franquia mensal de disparos ativos na WhatsApp Cloud API.

---

## 6. Estratégia de Divulgação Orgânica (Instagram, Blog & Tração Direta)

O tráfego pago (Meta Ads) continua sendo o motor principal de validação nos primeiros 30 dias. Os canais orgânicos seguem regras rígidas para não competir com o desenvolvimento do produto e o onboarding assistido:

### 6.1 Instagram Orgânico: 3 Contas com Agentes Especializados por Nicho
- **Estrutura:** Manter 3 perfis segmentados espelhando as verticais (ex.: `@iterum.beleza`, `@iterum.professores`, `@iterum.saude`), com bio deixando explícito o vínculo com a marca principal (`Sofia | Iterum Studio` / `iterumstudio.app`) para evitar estranhamento no checkout.
- **Papel dos 3 Agentes de IA:** Cada agente opera com contexto/prompt dedicado ao seu nicho e atua como **fábrica de rascunhos em lote semanal** (e não publicação cega), transformando objeções reais da Sofia/WhatsApp em:
  - 2 roteiros curtos de Reels (15–30s) focados em dor + prova visual da Sofia atendendo;
  - 1 carrossel prático por semana;
  - Legendas com CTA direto para a LP da vertical correspondente.
- **Operação Lean e Segura:**
  - Frequência inicial enxuta: **2 a 3 posts por semana por conta** (servindo também como vitrine de confiança para quem clica nos anúncios).
  - Produção de telas reais da Sofia e revisão humana em bloco **1x por semana (1–2h)**, com agendamento nativo via **Meta Business Suite** (proibido usar automação não oficial agressiva de DM/postagem para não arriscar bloqueio no Business Manager que hospeda Meta Ads e WhatsApp Cloud API).
- **Regra de Corte (alinhada ao Dia 7–30):** Ao pausar o nicho com pior desempenho no tráfego pago, **congelar imediatamente a conta do Instagram e o agente daquele nicho**, concentrando energia nos 1 ou 2 melhores.

### 6.2 Blog / SEO (Fase 2 — Pós-Validação)
- **Não priorizar no primeiro mês:** SEO exige 3–6+ meses para retorno e não combina com a janela de validação rápida de 7–30 dias.
- **Quando ativar:** Somente após validar os 1–2 nichos vencedores pós-Dia 30, usando `/blog` em MDX no próprio Next.js/Vercel.
- **Foco editorial (Fundo de Funil / Utilitário):**
  - Calculadoras simples de prejuízo por *no-show*;
  - Modelos prontos gratuitos (ex.: política de cancelamento/reposição para professores, mensagens de confirmação para estética);
  - Páginas de confiança e LGPD/discrição voltadas principalmente para `/saude`.

### 6.3 Tração Orgânica de Curto Prazo (Dias 8–30)
- **Outbound cirúrgico:** Abordagem direta (DM no Instagram / WhatsApp) para profissionais das verticais selecionadas oferecendo os 7 dias grátis com a Sofia já configurada.
- **Loop de indicação:** Incentivo por indicação entre pares (ex.: 1 mês grátis ou garantia da Oferta Fundadores) aproveitando que clientes finais experimentam a Sofia na prática.

---

## 7. Cronograma de Implantação — 1 Semana (7 Dias)

| Dia | Frente de Trabalho | Entregáveis e Ações Práticas |
| :--- | :--- | :--- |
| **Dia 1** | Arquitetura & Banco | Adicionar campo `niche` (`BEAUTY`, `EDUCATION`, `HEALTH`), `assistantName` (default `"Sofia"`) e campos de assinatura/trial (`trialEndsAt`, `planStatus`) no schema Prisma; aplicar migrations e middleware de acesso. |
| **Dia 2** | Regras de Agenda | Implementar soma de duração para múltiplos serviços (Beleza), bloqueio de remarcação por antecedência mínima (Professores) e suporte a horários recorrentes semanais (Saúde). |
| **Dia 3** | Prompts da Sofia & Demo | Estruturar e testar os 3 *system prompts* da Sofia por nicho (com interpolação de `assistantName`) + configurar o fluxo comercial de demonstração no número oficial do Iterum Studio. |
| **Dia 4** | Validação de Campo & Pagamentos | Realizar conversa presencial com o Marcelo (aulas particulares) para validar reposição/pacotes e ajustar fricções + conectar gateway recorrente (checkout + webhook idempotente). |
| **Dia 5** | Landing Pages & Onboarding | Publicar a home institucional `iterumstudio.app` e as 3 rotas dedicadas (`/beleza`, `/professores`, `/saude`) com provas visuais e CTA para WhatsApp + finalizar wizard de 4 passos (nome da assistente, horários e serviços). |
| **Dia 6** | Criativos, Tracking & Instagram | Gravar 2 vídeos curtos (15–30s) por nicho mostrando a Sofia agendando na prática; configurar Pixel/API de Conversões da Meta nas páginas e abastecer os perfis de Instagram via Meta Business Suite. |
| **Dia 7** | Go-Live & Campanha | Realizar teste ponta a ponta (anúncio → LP → demo Sofia → cadastro → trial) e publicar campanha piloto no Meta Ads com 3 conjuntos isolados e orçamento controlado. |

---

## 8. Indicadores de Acompanhamento Pós-Lançamento (Dias 8 a 30)

| Métrica / Indicador | Meta Inicial | Decisão Operacional |
| :--- | :--- | :--- |
| **CTR dos Anúncios (Meta Ads)** | ≥ 1,5% | Se abaixo de 1% após 3 dias, trocar o gancho inicial dos primeiros 3 segundos do vídeo. |
| **Conversão LP → Demo/Trial** | 15% a 25% | Ajustar headline e clareza da oferta de 7 dias grátis na rota específica do nicho. |
| **Ativação em 24h (Aha! Moment)** | ≥ 50% | Abordar no WhatsApp quem criou conta mas não concluiu o primeiro agendamento teste. |
| **Realocação de Verba por Nicho** | Avaliação no Dia 7 | Pausar o nicho com maior custo por trial ativado (e congelar seu agente/conta de Instagram) e concentrar verba nos dois melhores. |
