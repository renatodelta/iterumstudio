import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { tenantDb, type TenantDb } from "@/lib/tenant-db";
import { decryptSecret } from "@/lib/crypto/secret-box";

/**
 * Helpers do webhook da WhatsApp Cloud API.
 *
 * Roteamento: o tenant é determinado SOMENTE pelo `metadata.phone_number_id`
 * do payload (UNIQUE em business_whatsapp_configs), após validar a assinatura
 * X-Hub-Signature-256. Nunca use o número do remetente para achar o tenant:
 * o mesmo cliente final pode falar com vários assinantes, e cada um terá seu
 * próprio registro Customer isolado (@@unique([businessId, phone])).
 */

export interface WhatsAppTenant {
  businessId: string;
  db: TenantDb;
  /** Token já decifrado (AAD = businessId). */
  getAccessToken: () => string;
}

export async function resolveTenantByPhoneNumberId(phoneNumberId: string): Promise<WhatsAppTenant | null> {
  if (!phoneNumberId || phoneNumberId.length > 64) return null;

  const config = await prisma.businessWhatsAppConfig.findUnique({
    where: { phoneNumberId },
    select: {
      businessId: true,
      isActive: true,
      systemUserTokenEncrypted: true,
      business: { select: { status: true } },
    },
  });
  if (!config || !config.isActive || config.business.status !== "ACTIVE") return null;

  return {
    businessId: config.businessId,
    db: tenantDb(config.businessId),
    getAccessToken: () => decryptSecret(config.systemUserTokenEncrypted, config.businessId),
  };
}

/**
 * Registra a mensagem recebida de forma idempotente. A Meta reentrega
 * mensagens; se `waMessageId` já existir NESTE tenant, devolve
 * `duplicate: true` e o chamador NÃO deve acionar a IA de novo.
 */
export async function recordInboundMessage(
  db: TenantDb,
  input: { customerId: string; waMessageId: string; content: string }
): Promise<{ duplicate: boolean; messageId?: string }> {
  try {
    const message = await db.message.create({
      data: {
        customerId: input.customerId,
        waMessageId: input.waMessageId,
        content: input.content,
        direction: "INBOUND",
      } as Prisma.MessageUncheckedCreateInput,
      select: { id: true },
    });
    return { duplicate: false, messageId: message.id };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { duplicate: true };
    }
    throw error;
  }
}

/** Últimas N mensagens (6–8) do atendimento, em ordem cronológica, para a IA. */
export async function getRecentHistory(db: TenantDb, customerId: string, limit = 8) {
  const rows = await db.message.findMany({
    where: { customerId },
    orderBy: { createdAt: "desc" },
    take: Math.min(Math.max(limit, 1), 8),
    select: { direction: true, content: true, createdAt: true },
  });
  return rows.reverse();
}
