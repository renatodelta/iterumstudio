# Dia 7 — Go-Live & Campanha Piloto no Meta Ads

## 1. Verificação Ponta a Ponta em Produção (`https://iterumstudio.app`)

Fluxo validado em produção contra o banco `iterum_studio`:
- Home (`/`) e 3 LPs isoladas (`/beleza`, `/professores`, `/saude`) — **200 OK**
- Simulador comercial da Sofia (`POST /api/demo/sofia`) — **200 OK**
- Cadastro + criação automática de trial de 7 dias (`POST /api/auth/signup`) — **201 Created**
- Wizard de Onboarding de 4 passos (`GET /onboarding`, `GET/PATCH /api/app/onboarding`) — **200 OK**
- Página de Assinatura Asaas (`GET /assinatura`) — **200 OK**
- Proteção do Webhook Asaas (`POST /api/webhooks/asaas` com token inválido) — **401 Unauthorized**

---

## 2. Estrutura da Campanha Piloto no Meta Ads (3 Conjuntos Isolados)

- **Objetivo da campanha:** Vendas / Cadastros (evento de conversão: **`StartTrial`** — ou `CompleteRegistration` nos primeiros dias se precisar de volume).
- **Orçamento:** ABO (orçamento no nível do conjunto) com verba igual e controlada nos 3 conjuntos para comparar custo por trial ativado de forma justa.
- **Posicionamentos:** Instagram Reels, Stories e Feed (Advantage+ ou manual focado em mobile).

### Conjunto 1 — Beleza & Estética
- **Destino (URL):** `https://iterumstudio.app/beleza?utm_source=meta&utm_medium=cpc&utm_campaign=piloto_dia7&utm_content=beleza`
- **Público (Brasil, 23–50 anos):** Interesses em *Design de sobrancelhas, Extensão de cílios, Estética facial, Salão de beleza, Nail designer* + cargos/comportamento de proprietários de pequenos negócios.
- **Criativos:** Os 2 Reels de `Beleza` de [DIA_6_CRIATIVOS_E_INSTAGRAM.md](./DIA_6_CRIATIVOS_E_INSTAGRAM.md).
- **Texto principal:** *"Pare de perder clientes enquanto está atendendo com as mãos ocupadas. A Sofia responde no WhatsApp na hora, soma combos (ex: cílios + sobrancelha) e reduz faltas. Teste ao vivo e ganhe 7 dias grátis sem cartão."*
- **CTA:** `Saiba mais` / `Testar grátis`

### Conjunto 2 — Professores Particulares
- **Destino (URL):** `https://iterumstudio.app/professores?utm_source=meta&utm_medium=cpc&utm_campaign=piloto_dia7&utm_content=professores`
- **Público (Brasil, 24–55 anos):** Interesses em *Professor particular, Ensino de idiomas, Reforço escolar, Preparação para vestibulares, Tutoria*.
- **Criativos:** Os 2 Reels de `Professores` de [DIA_6_CRIATIVOS_E_INSTAGRAM.md](./DIA_6_CRIATIVOS_E_INSTAGRAM.md).
- **Texto principal:** *"Cansado de aluno desmarcando 20 minutos antes da aula? A Sofia organiza suas aulas particulares, aplica sua regra de antecedência mínima no automático e agenda aulas experimentais 24h. Teste 7 dias grátis."*
- **CTA:** `Saiba mais`

### Conjunto 3 — Saúde Autônoma
- **Destino (URL):** `https://iterumstudio.app/saude?utm_source=meta&utm_medium=cpc&utm_campaign=piloto_dia7&utm_content=saude`
- **Público (Brasil, 25–55 anos):** Interesses em *Psicologia clínica, Psicoterapia, Nutrição clínica, Fonoaudiologia, Consultório particular*.
- **Criativos:** Os 2 Reels de `Saúde` de [DIA_6_CRIATIVOS_E_INSTAGRAM.md](./DIA_6_CRIATIVOS_E_INSTAGRAM.md).
- **Texto principal:** *"Quantos pacientes novos mandam mensagem enquanto você está em sessão de 50 minutos? A Sofia acolhe no WhatsApp com discrição, organiza horários semanais recorrentes e envia lembretes discretos. Teste 7 dias grátis."*
- **CTA:** `Saiba mais`

---

## 3. Regra de Decisão Pós-Lançamento (Dias 8 a 30)

Conforme [PLANO_DE_NEGOCIO.md](./PLANO_DE_NEGOCIO.md):
1. **No Dia 7 de campanha:** pausar o nicho com **maior custo por trial ativado** (e congelar imediatamente a conta do Instagram e o agente daquele nicho).
2. **Meta de validação:** manter custo por trial ativado abaixo de `R$ 15,00` e conversão de trial para pagante acima de `25%`.
3. **Ativação em 24h:** acompanhar quem criou conta em `/cadastro` para garantir que completou os 4 passos de `/onboarding` e conectou o atendimento.
