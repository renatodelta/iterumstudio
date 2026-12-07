import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

/**
 * Client Prisma com escopo obrigatório de tenant.
 *
 * TODO acesso a dados de um assinante (dashboard, API do app, IA do WhatsApp)
 * deve passar por `tenantDb(businessId)`. O client cru (`@/lib/prisma`) é
 * restrito a arquivos de infraestrutura por scripts/check-tenant-isolation.mjs.
 *
 * Garantias aplicadas em toda operação:
 *  - leitura/atualização/remoção: `businessId` é forçado no `where`
 *    (sobrescreve qualquer valor vindo do chamador);
 *  - criação: `businessId` é injetado no `data`; valor divergente => erro;
 *  - `businessId` não pode ser alterado em update (também bloqueado por trigger);
 *  - `Business`: só o próprio registro pode ser lido/atualizado; create/delete proibidos;
 *  - modelos globais (WebhookEvent) não são acessíveis por aqui.
 *
 * Defesa em profundidade no banco: FKs compostas `[id, businessId]` impedem
 * que relações aninhadas (connect/create) liguem registros de tenants distintos.
 */

export class TenantIsolationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TenantIsolationError";
  }
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Modelos cujas linhas pertencem a um tenant via coluna `businessId`. */
export const TENANT_SCOPED_MODELS = new Set<Prisma.ModelName>([
  "User",
  "Session",
  "BusinessWhatsAppConfig",
  "Subscription",
  "Service",
  "Professional",
  "Customer",
  "Appointment",
  "AppointmentService",
  "Waitlist",
  "Message",
]);

/** Modelos globais: nunca expostos pelo client do tenant. */
const GLOBAL_MODELS = new Set<Prisma.ModelName>(["WebhookEvent"]);

const READ_ONLY_TENANT_MODELS = new Set<Prisma.ModelName>(["Subscription"]);

const READ_OPS = new Set([
  "findUnique",
  "findUniqueOrThrow",
  "findFirst",
  "findFirstOrThrow",
  "findMany",
  "count",
  "aggregate",
  "groupBy",
]);

const WHERE_OPS = new Set([
  ...READ_OPS,
  "update",
  "updateMany",
  "delete",
  "deleteMany",
  "upsert",
]);

type AnyArgs = Record<string, any>;

function assertNoForeignTenant(data: unknown, businessId: string, model: string) {
  if (!data || typeof data !== "object") return;
  const record = data as AnyArgs;
  if ("businessId" in record && record.businessId !== undefined && record.businessId !== businessId) {
    throw new TenantIsolationError(`[${model}] businessId divergente do tenant da sessão.`);
  }
  if ("business" in record && record.business !== undefined) {
    throw new TenantIsolationError(
      `[${model}] use o escalar businessId (injetado automaticamente), não a relação "business".`
    );
  }
}

function withTenantData(data: unknown, businessId: string, model: string): AnyArgs {
  assertNoForeignTenant(data, businessId, model);
  return { ...(data as AnyArgs), businessId };
}

function assertNoTenantChange(data: unknown, businessId: string, model: string) {
  if (!data || typeof data !== "object") return;
  assertNoForeignTenant(data, businessId, model);
  if ("businessId" in (data as AnyArgs)) {
    throw new TenantIsolationError(`[${model}] businessId é imutável.`);
  }
}

function scopeBusinessModel(operation: string, args: AnyArgs, businessId: string): AnyArgs {
  if (args.where && typeof args.where === "object" && "id" in args.where && args.where.id !== undefined && args.where.id !== businessId) {
    throw new TenantIsolationError(`[Business] tentativa de acessar/alterar outro tenant.`);
  }
  switch (operation) {
    case "findUnique":
    case "findUniqueOrThrow":
    case "update":
      if (operation === "update") assertBusinessUpdateSafe(args.data);
      return { ...args, where: { ...(args.where ?? {}), id: businessId } };
    case "findFirst":
    case "findFirstOrThrow":
    case "findMany":
    case "count":
    case "aggregate":
    case "groupBy":
      return { ...args, where: { AND: [args.where ?? {}, { id: businessId }] } };
    case "updateMany":
      assertBusinessUpdateSafe(args.data);
      return { ...args, where: { AND: [args.where ?? {}, { id: businessId }] } };
    default:
      throw new TenantIsolationError(`[Business] operação "${operation}" não permitida no escopo do tenant.`);
  }
}

/** Campos de cobrança/estado só podem mudar via webhook/admin, nunca pelo tenant. */
const BUSINESS_PROTECTED_FIELDS = ["id", "planStatus", "trialEndsAt", "status", "plan", "isFounder", "isDemo"];

function assertBusinessUpdateSafe(data: unknown) {
  if (!data || typeof data !== "object") return;
  for (const field of BUSINESS_PROTECTED_FIELDS) {
    if (field in (data as AnyArgs)) {
      throw new TenantIsolationError(`[Business] campo "${field}" não pode ser alterado pelo tenant.`);
    }
  }
}

export function scopeArgs(
  model: string,
  operation: string,
  rawArgs: unknown,
  businessId: string
): AnyArgs {
  const args = (rawArgs ?? {}) as AnyArgs;

  if (model === "Business") return scopeBusinessModel(operation, args, businessId);

  if (GLOBAL_MODELS.has(model as Prisma.ModelName) || !TENANT_SCOPED_MODELS.has(model as Prisma.ModelName)) {
    throw new TenantIsolationError(`[${model}] modelo não acessível no escopo do tenant.`);
  }

  if (READ_ONLY_TENANT_MODELS.has(model as Prisma.ModelName) && !READ_OPS.has(operation)) {
    throw new TenantIsolationError(`[${model}] somente leitura no escopo do tenant (mutação apenas via webhook/billing).`);
  }

  switch (operation) {
    case "create":
      return { ...args, data: withTenantData(args.data, businessId, model) };
    case "createMany":
    case "createManyAndReturn": {
      const rows = Array.isArray(args.data) ? args.data : [args.data];
      return { ...args, data: rows.map((row: unknown) => withTenantData(row, businessId, model)) };
    }
    case "upsert":
      assertNoTenantChange(args.update, businessId, model);
      return {
        ...args,
        where: { ...(args.where ?? {}), businessId },
        create: withTenantData(args.create, businessId, model),
      };
    case "update":
    case "updateMany":
      assertNoTenantChange(args.data, businessId, model);
      break;
  }

  if (!WHERE_OPS.has(operation)) {
    throw new TenantIsolationError(`[${model}] operação "${operation}" não suportada no escopo do tenant.`);
  }

  if (operation === "findUnique" || operation === "findUniqueOrThrow" || operation === "update" || operation === "delete") {
    // WhereUniqueInput aceita filtros extras (Prisma >= 5); o spread garante
    // que o businessId da sessão sobrescreva qualquer valor do chamador.
    return { ...args, where: { ...(args.where ?? {}), businessId } };
  }

  return { ...args, where: { AND: [args.where ?? {}, { businessId }] } };
}

export function tenantDb(businessId: string) {
  if (typeof businessId !== "string" || !UUID_RE.test(businessId)) {
    throw new TenantIsolationError("businessId inválido para escopo de tenant.");
  }

  return prisma.$extends({
    name: `tenant-scope`,
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          return query(scopeArgs(model, operation, args, businessId) as typeof args);
        },
      },
    },
  });
}

export type TenantDb = ReturnType<typeof tenantDb>;
