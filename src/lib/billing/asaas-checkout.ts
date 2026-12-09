import type { PlanTier } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface PlanPricing {
  tier: PlanTier;
  label: string;
  tagline: string;
  standardPrice: number;
  founderPrice: number;
  features: string[];
}

export const PLAN_PRICING: Record<PlanTier, PlanPricing> = {
  SOLO: {
    tier: "SOLO",
    label: "Solo",
    tagline: "Para profissional autônomo",
    standardPrice: 79.9,
    founderPrice: 59.9,
    features: [
      "1 agenda profissional",
      "Atendente virtual no WhatsApp 24/7",
      "Lembretes automáticos anti no-show",
      "Regras inteligentes do seu nicho",
    ],
  },
  ESTUDIO: {
    tier: "ESTUDIO",
    label: "Estúdio",
    tagline: "Para pequenos espaços e equipes",
    standardPrice: 139.9,
    founderPrice: 109.9,
    features: [
      "Até 3 profissionais na mesma agenda",
      "Atendente virtual com nome personalizado",
      "Lista de espera automática",
      "Relatórios de comparecimento",
    ],
  },
  CLINICA: {
    tier: "CLINICA",
    label: "Clínica",
    tagline: "Para clínicas e múltiplos atendimentos",
    standardPrice: 199.9,
    founderPrice: 159.9,
    features: [
      "Até 6 profissionais e salas",
      "Recorrência semanal para pacientes",
      "Fluxo de confirmação discreto",
      "Suporte prioritário no WhatsApp",
    ],
  },
};

export class AsaasCheckoutError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function getAsaasBaseUrl(apiKey: string): string {
  if (process.env.ASAAS_API_URL) {
    return process.env.ASAAS_API_URL.replace(/\/+$/, "");
  }
  const isSandbox = process.env.ASAAS_SANDBOX === "true" || apiKey.includes("hmlg");
  return isSandbox ? "https://api-sandbox.asaas.com/v3" : "https://api.asaas.com/v3";
}

function todaySaoPauloIso(): string {
  const now = new Date();
  // UTC-3 (Brasília) sem horário de verão
  const sp = new Date(now.getTime() - 3 * 60 * 60 * 1000);
  return sp.toISOString().slice(0, 10);
}

async function asaasRequest<T>(
  baseUrl: string,
  apiKey: string,
  path: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      access_token: apiKey,
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const errors = Array.isArray(data.errors)
      ? (data.errors as Array<{ description?: string }>).map((e) => e.description).filter(Boolean).join("; ")
      : undefined;
    throw new AsaasCheckoutError(
      res.status >= 400 && res.status < 500 ? 400 : 502,
      errors || `Erro na comunicação com o Asaas (HTTP ${res.status}).`
    );
  }
  return data as T;
}

export async function createAsaasSubscriptionCheckout(params: {
  businessId: string;
  plan: PlanTier;
  cpfCnpj?: string;
}): Promise<{
  checkoutUrl: string;
  subscriptionId: string;
  plan: PlanTier;
  value: number;
}> {
  const apiKey = process.env.ASAAS_API_KEY?.trim();
  if (!apiKey) {
    throw new AsaasCheckoutError(
      503,
      "Gateway de pagamento (ASAAS_API_KEY) não configurado neste ambiente."
    );
  }

  const business = await prisma.business.findUnique({
    where: { id: params.businessId },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      isFounder: true,
      subscription: {
        select: {
          asaasCustomerId: true,
          asaasSubscriptionId: true,
        },
      },
    },
  });

  if (!business) {
    throw new AsaasCheckoutError(404, "Conta não encontrada.");
  }

  const baseUrl = getAsaasBaseUrl(apiKey);
  const pricing = PLAN_PRICING[params.plan];
  const value = business.isFounder ? pricing.founderPrice : pricing.standardPrice;

  let customerId = business.subscription?.asaasCustomerId ?? null;
  if (!customerId) {
    const cleanDoc = params.cpfCnpj?.replace(/\D/g, "");
    const cleanPhone = business.phone?.replace(/\D/g, "");
    const customer = await asaasRequest<{ id: string }>(baseUrl, apiKey, "/customers", {
      method: "POST",
      body: JSON.stringify({
        name: business.name,
        email: business.email,
        ...(cleanDoc && (cleanDoc.length === 11 || cleanDoc.length === 14)
          ? { cpfCnpj: cleanDoc }
          : {}),
        ...(cleanPhone && cleanPhone.length >= 10 ? { mobilePhone: cleanPhone } : {}),
        externalReference: business.id,
        notificationDisabled: false,
      }),
    });
    customerId = customer.id;
  }

  const subscription = await asaasRequest<{ id: string }>(baseUrl, apiKey, "/subscriptions", {
    method: "POST",
    body: JSON.stringify({
      customer: customerId,
      billingType: "UNDEFINED",
      value,
      nextDueDate: todaySaoPauloIso(),
      cycle: "MONTHLY",
      description: `Iterum Studio — Plano ${pricing.label}${business.isFounder ? " (Fundador)" : ""}`,
      externalReference: business.id,
    }),
  });

  const payments = await asaasRequest<{
    data?: Array<{ id?: string; invoiceUrl?: string; bankSlipUrl?: string }>;
  }>(baseUrl, apiKey, `/subscriptions/${encodeURIComponent(subscription.id)}/payments?limit=1`, {
    method: "GET",
  });

  const firstPayment = payments.data?.[0];
  const checkoutUrl = firstPayment?.invoiceUrl ?? firstPayment?.bankSlipUrl;
  if (!checkoutUrl) {
    throw new AsaasCheckoutError(
      502,
      "Assinatura criada no Asaas, mas a URL de pagamento ainda não foi retornada."
    );
  }

  await prisma.$transaction([
    prisma.business.update({
      where: { id: business.id },
      data: { plan: params.plan },
    }),
    prisma.subscription.upsert({
      where: { businessId: business.id },
      create: {
        businessId: business.id,
        asaasCustomerId: customerId,
        asaasSubscriptionId: subscription.id,
      },
      update: {
        asaasCustomerId: customerId,
        asaasSubscriptionId: subscription.id,
      },
    }),
  ]);

  return {
    checkoutUrl,
    subscriptionId: subscription.id,
    plan: params.plan,
    value,
  };
}
