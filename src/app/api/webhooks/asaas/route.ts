import { NextResponse } from "next/server";
import { parseAsaasPayload, processAsaasWebhook, verifyAsaasToken } from "@/lib/billing/asaas-webhook";

const MAX_BODY_BYTES = 256 * 1024;

/**
 * Webhook do Asaas. Configure no painel do Asaas:
 *   URL:   https://iterumstudio.app/api/webhooks/asaas
 *   Token: o mesmo valor de ASAAS_WEBHOOK_TOKEN (nunca a API key)
 *   Eventos: PAYMENT_CONFIRMED, PAYMENT_RECEIVED, PAYMENT_OVERDUE,
 *            SUBSCRIPTION_DELETED, SUBSCRIPTION_INACTIVATED
 */
export async function POST(request: Request) {
  const expected = process.env.ASAAS_WEBHOOK_TOKEN;
  if (!expected) {
    return NextResponse.json({ error: "Webhook não configurado." }, { status: 503 });
  }

  if (!verifyAsaasToken(request.headers.get("asaas-access-token"), expected)) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const raw = await request.text();
  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload muito grande." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const payload = parseAsaasPayload(body);
  if (!payload) {
    return NextResponse.json({ error: "Payload inválido." }, { status: 400 });
  }

  try {
    const result = await processAsaasWebhook(payload);
    return NextResponse.json({ received: true, outcome: result.outcome });
  } catch (error) {
    console.error("[asaas-webhook] falha ao processar", payload.id, error);
    // 5xx faz o Asaas reenviar; a idempotência garante efeito único.
    return NextResponse.json({ error: "Falha temporária." }, { status: 500 });
  }
}
