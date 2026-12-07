<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:iterum-project-memory -->

## Memória de Desenvolvimento & Diretrizes de Negócio — Iterum Studio

Documento completo de referência: `docs/PLANO_DE_NEGOCIO.md` (meta de lançamento: **7 dias / 1 semana**).

### 1. Arquitetura de Produto (Vitrine Segmentada + Motor Único)
- **Domínio institucional:** `iterumstudio.app` + 3 rotas/verticais dedicadas para aquisição: `/beleza` (`BEAUTY`), `/professores` (`EDUCATION`) e `/saude` (`HEALTH`).
- **Execução Solo / Multi-tenant:** Manter um **único banco de dados (Prisma) e código-base** no backend, variando apenas nomenclatura da interface, regras de agenda por vertical, comunicação das LPs e *system prompt* da assistente.
- **Regras de agenda por vertical:**
  - `BEAUTY` (Cliente / Serviço): soma automática de duração para serviços combinados.
  - `EDUCATION` (Aluno / Aula): bloqueio de remarcação/cancelamento por antecedência mínima e suporte a pacotes/reposições.
  - `HEALTH` (Paciente / Sessão): horários recorrentes semanais, tom acolhedor e lembretes discretos.

### 2. Identidade da Atendente Virtual ("Sofia" + Configurável)
- **Da porta para fora (LPs, anúncios e número central de demo):** usar sempre o nome **Sofia** nas 3 verticais para manter marca única e fluxo de demonstração centralizado.
- **Da porta para dentro (conta do assinante):** suportar campo `assistantName` no schema Prisma com valor padrão `"Sofia"`, editável pelo usuário no Wizard de onboarding e injetado dinamicamente no *system prompt* (`Você é ${assistantName}...`). Liberado para todos os planos no MVP para maximizar ativação em 24h.

### 3. Monetização, Pagamentos e Controle de Custos
- **Trial:** 7 dias grátis sem cartão de crédito, controlado por `trialEndsAt` e `planStatus` no banco.
- **Planos:** Solo (`R$ 79,90` / fundadores `R$ 59,90`), Estúdio (`R$ 139,90` / `R$ 109,90`) e Clínica (`R$ 199,90` / `R$ 159,90`).
- **Gateway (Asaas):** checkout hospedado + webhook idempotente (`/api/webhooks/asaas`) tratando os eventos essenciais: assinatura ativa (libera), pagamento atrasado (alerta) e cancelada (suspende).
- **Custos de IA e WhatsApp:** limitar histórico enviado ao modelo às últimas **6–8 mensagens** da janela de atendimento e respeitar a franquia de disparos ativos na WhatsApp Cloud API.

### 4. Diretrizes de Divulgação Orgânica & Escopo MVP
- **Instagram (3 contas / 3 agentes especializados):**
  - Espelhar as 3 verticais com vínculo explícito ao `iterumstudio.app` na bio.
  - Agentes operam em **batch semanal (fábrica de rascunhos)** para Reels curtos (15–30s), carrosséis e legendas, com revisão/produção humana e **agendamento nativo via Meta Business Suite** (evitar automações não oficiais que arrisquem o Business Manager).
  - Aplicar a mesma régua do Dia 7–30 do Meta Ads: ao pausar um nicho no pago, congelar a conta/agente correspondente.
- **Blog / SEO (`/blog`):** **fora de escopo no MVP (Dias 1–30)**. Só implementar após validação pós-lançamento dos nichos vencedores, com foco em conteúdo utilitário/fundo de funil (calculadoras de *no-show*, modelos prontos e confiança/LGPD para saúde).

### 5. Fluxo de Versionamento e GitHub
- **Conta GitHub padrão:** usar sempre a conta **`renatodelta`** para `github.com` neste projeto (`git config --local credential.https://github.com.username renatodelta`), evitando seleção interativa de conta no `git push`.
- **Sincronização obrigatória:** Tudo o que for construído, alterado ou documentado neste projeto deve ser commitado e enviado (`git push`) para o repositório online no GitHub (`origin`: `https://github.com/renatodelta/iterumstudio.git`) ao concluir a entrega, mantendo o repositório remoto sempre atualizado.

### 6. Checklist Obrigatório de Produção (Lembrar proativamente no deploy / configuração de produção)
> **REGRA PARA O AGENTE:** Sempre que o usuário falar em configurar produção, fazer deploy, publicar no Vercel, ligar o Asaas ou ir ao ar (go-live), **lembrar explicitamente todos os itens abaixo** até confirmar que foram feitos:
- **`ENCRYPTION_KEY`**: definir no ambiente de produção com 32 bytes em base64 (gerar com `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` — referência em `.env.example`).
- **`ASAAS_API_KEY` e `ASAAS_WEBHOOK_TOKEN`**: configurar ambos no ambiente de produção (**NUNCA** reutilizar a API key como token do webhook).
- **Webhook no painel do Asaas**: apontar para `https://iterumstudio.app/api/webhooks/asaas`, configurar o header `asaas-access-token` igual a `ASAAS_WEBHOOK_TOKEN` e habilitar exatamente os eventos:
  - `PAYMENT_CONFIRMED`
  - `PAYMENT_RECEIVED`
  - `PAYMENT_OVERDUE`
  - `SUBSCRIPTION_DELETED`
  - `SUBSCRIPTION_INACTIVATED`
- **Migrations no banco de produção**: executar `npm run db:migrate` (`prisma migrate deploy`) apontando para o PostgreSQL de produção (garante extensão `btree_gist`, FKs compostas, triggers de imutabilidade de `business_id`, `CHECK` de trial e constraint anti *double-booking*).

<!-- END:iterum-project-memory -->
