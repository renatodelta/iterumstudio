import { createHash, timingSafeEqual } from "node:crypto";
import { Prisma, type PlanStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

/**
 * Processamento idempotente de webhooks do Asaas.
 *
 * Garantias:
 *  1. Autenticidade: header `asaas-access-token` comparado em tempo constante.
 *  2. Idempotência: `webhook_events (provider, external_id)` é UNIQUE; o evento
 *     é gravado antes de qualquer efeito e processado sob `SELECT ... FOR UPDATE`,
 *     então reentregas e entregas concorrentes produzem efeito exatamente 1 vez.
 *  3. Ordem: eventos com `dateCreated` anterior ao último aplicado são ignorados.
 *  4. Isolamento: o tenant é resolvido pelo `asaas_subscription_id` já vinculado
 *     (ou, no 1º evento, pelo `externalReference` = businessId que NÓS enviamos
 *     ao criar a assinatura). Divergências de tenant/cliente são rejeitadas e
 *     nunca afetam outro assinante.
 */

export const ASAAS_EVENT_TO_PLAN_STATUS: Readonly<Record<string, PlanStatus>> = {
  PAYMENT_CONFIRMED: "ACTIVE",
  PAYMENT_RECEIVED: "ACTIVE",
  PAYMENT_OVERDUE: "PAST_DUE",
  SUBSCRIPTION_DELETED: "CANCELED",
  SUBSCRIPTION_INACTIVATED: "CANCELED",
};

const TERMINAL_EVENTS = new Set(["SUBSCRIPTION_DELETED", "SUBSCRIPTION_INACTIVATED"]);

/** Desempate quando dois eventos têm o mesmo dateCreated (resolução de segundos). */
const STATUS_RANK: Record<PlanStatus, number> = { TRIAL: 0, PAST_DUE: 1, ACTIVE: 2, CANCELED: 3 };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface AsaasWebhookPayload {
  id: string;
  event: string;
  dateCreated?: string;
  payment?: {
    id?: string;
    customer?: string;
    subscription?: string | null;
    externalReference?: string | null;
    dueDate?: string;
  };
  subscription?: {
    id?: string;
    customer?: string;
    externalReference?: string | null;
    nextDueDate?: string;
  };
}

export type AsaasProcessResult =
  | { outcome: "processed"; businessId: string; planStatus: PlanStatus }
  | { outcome: "ignored"; reason: string; businessId?: string }
  | { outcome: "duplicate" };

export function verifyAsaasToken(received: string | null, expected: string | undefined): boolean {
  if (!received || !expected) return false;
  const a = createHash("sha256").update(received).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

/** Asaas envia "YYYY-MM-DD HH:mm:ss" no fuso de Brasília (UTC-03:00, sem horário de verão). */
export function parseAsaasDate(value: string | undefined | null): Date | null {
  if (!value) return null;
  const m = /^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}:\d{2}))?$/.exec(value.trim());
  if (!m) return null;
  const date = new Date(`${m[1]}T${m[2] ?? "00:00:00"}-03:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function parseAsaasPayload(body: unknown): AsaasWebhookPayload | null {
  if (!body || typeof body !== "object") return null;
  const p = body as Record<string, unknown>;
  if (typeof p.id !== "string" || p.id.length === 0 || p.id.length > 200) return null;
  if (typeof p.event !== "string" || !/^[A-Z_]{1,100}$/.test(p.event)) return null;
  return p as unknown as AsaasWebhookPayload;
}

export function extractRefs(payload: AsaasWebhookPayload) {
  const sub = payload.subscription;
  const pay = payload.payment;
  return {
    subscriptionId: (sub?.id ?? pay?.subscription ?? null) || null,
    customerId: (sub?.customer ?? pay?.customer ?? null) || null,
    externalReference: (sub?.externalReference ?? pay?.externalReference ?? null) || null,
    nextDueDate: parseAsaasDate(sub?.nextDueDate ?? null),
  };
}

type Tx = Prisma.TransactionClient;

async function applyEvent(
  tx: Tx,
  payload: AsaasWebhookPayload,
  occurredAt: Date
): Promise<AsaasProcessResult> {
  const target = ASAAS_EVENT_TO_PLAN_STATUS[payload.event];
  if (!target) return { outcome: "ignored", reason: "unhandled_event" };

  const refs = extractRefs(payload);
  if (!refs.subscriptionId) return { outcome: "ignored", reason: "not_a_subscription_event" };

  // --- Resolução do tenant -------------------------------------------------
  let businessId: string;
  const linked = await tx.subscription.findUnique({
    where: { asaasSubscriptionId: refs.subscriptionId },
    select: { businessId: true, asaasCustomerId: true },
  });

  if (linked) {
    if (refs.externalReference && refs.externalReference !== linked.businessId) {
      return { outcome: "ignored", reason: "tenant_mismatch", businessId: linked.businessId };
    }
    if (linked.asaasCustomerId && refs.customerId && linked.asaasCustomerId !== refs.customerId) {
      return { outcome: "ignored", reason: "customer_mismatch", businessId: linked.businessId };
    }
    businessId = linked.businessId;
  } else {
    if (!refs.externalReference || !UUID_RE.test(refs.externalReference)) {
      return { outcome: "ignored", reason: "unknown_subscription" };
    }
    const business = await tx.business.findUnique({
      where: { id: refs.externalReference },
      select: { id: true },
    });
    if (!business) return { outcome: "ignored", reason: "unknown_business" };
    businessId = business.id;
  }

  // Serializa todos os eventos do mesmo tenant.
  await tx.$queryRaw`SELECT id FROM businesses WHERE id = ${businessId} FOR UPDATE`;

  let current = await tx.subscription.findUnique({ where: { businessId } });

  if (!current || !current.asaasSubscriptionId) {
    current = await tx.subscription.upsert({
      where: { businessId },
      create: { businessId, asaasSubscriptionId: refs.subscriptionId, asaasCustomerId: refs.customerId },
      update: { asaasSubscriptionId: refs.subscriptionId, asaasCustomerId: refs.customerId ?? undefined },
    });
  } else if (current.asaasSubscriptionId !== refs.subscriptionId) {
    // Evento de OUTRA assinatura deste tenant. Só uma ativação troca a assinatura vigente
    // (ex.: reassinou após cancelar); eventos da assinatura antiga não afetam a nova.
    if (target !== "ACTIVE") return { outcome: "ignored", reason: "stale_subscription", businessId };
    current = await tx.subscription.update({
      where: { businessId },
      data: {
        asaasSubscriptionId: refs.subscriptionId,
        asaasCustomerId: refs.customerId,
        lastEventAt: null,
        lastEventType: null,
        currentPeriodEnd: null,
      },
    });
  }

  // --- Ordem / estado terminal --------------------------------------------
  if (current.lastEventType && TERMINAL_EVENTS.has(current.lastEventType)) {
    return { outcome: "ignored", reason: "subscription_terminated", businessId };
  }
  if (current.lastEventAt) {
    if (occurredAt < current.lastEventAt) {
      return { outcome: "ignored", reason: "out_of_order", businessId };
    }
    if (occurredAt.getTime() === current.lastEventAt.getTime()) {
      const biz = await tx.business.findUniqueOrThrow({ where: { id: businessId }, select: { planStatus: true } });
      if (STATUS_RANK[target] < STATUS_RANK[biz.planStatus]) {
        return { outcome: "ignored", reason: "same_instant_lower_precedence", businessId };
      }
    }
  }

  await tx.subscription.update({
    where: { businessId },
    data: {
      lastEventAt: occurredAt,
      lastEventType: payload.event,
      asaasCustomerId: current.asaasCustomerId ?? refs.customerId,
      ...(refs.nextDueDate ? { currentPeriodEnd: refs.nextDueDate } : {}),
    },
  });

  await tx.business.update({ where: { id: businessId }, data: { planStatus: target } });

  return { outcome: "processed", businessId, planStatus: target };
}

export async function processAsaasWebhook(
  payload: AsaasWebhookPayload,
  now: Date = new Date()
): Promise<AsaasProcessResult> {
  const occurredAt = parseAsaasDate(payload.dateCreated) ?? now;

  // 1) Grava o evento ANTES de qualquer efeito (chave de idempotência).
  try {
    await prisma.webhookEvent.create({
      data: {
        provider: "ASAAS",
        externalId: payload.id,
        eventType: payload.event,
        payload: payload as unknown as Prisma.InputJsonValue,
        occurredAt,
      },
    });
  } catch (error) {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002")) throw error;
    // Já existe: pode ser reentrega de um evento processado (=> duplicate) ou
    // retentativa de um que falhou (=> reprocessa abaixo, sob lock).
  }

  try {
    return await prisma.$transaction(
      async (tx) => {
        const rows = await tx.$queryRaw<{ id: string; status: string }[]>`
          SELECT id, status::text AS status FROM webhook_events
          WHERE provider = 'ASAAS' AND external_id = ${payload.id}
          FOR UPDATE`;
        const row = rows[0];
        if (!row) throw new Error("webhook_event_missing");
        if (row.status === "PROCESSED" || row.status === "IGNORED") return { outcome: "duplicate" } as const;

        const result = await applyEvent(tx, payload, occurredAt);

        await tx.webhookEvent.update({
          where: { id: row.id },
          data: {
            status: result.outcome === "processed" ? "PROCESSED" : "IGNORED",
            businessId: result.outcome === "duplicate" ? undefined : result.businessId ?? null,
            error: result.outcome === "ignored" ? result.reason : null,
            attempts: { increment: 1 },
            processedAt: new Date(),
          },
        });
        return result;
      },
      { timeout: 15_000 }
    );
  } catch (error) {
    await prisma.webhookEvent
      .update({
        where: { provider_externalId: { provider: "ASAAS", externalId: payload.id } },
        data: {
          status: "FAILED",
          attempts: { increment: 1 },
          error: error instanceof Error ? error.message.slice(0, 1000) : "unknown_error",
        },
      })
      .catch(() => undefined);
    throw error;
  }
}
