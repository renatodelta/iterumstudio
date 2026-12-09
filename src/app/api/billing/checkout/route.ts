import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { PlanTier } from "@prisma/client";
import { SESSION_COOKIE, resolveSession } from "@/lib/auth/session";
import { AsaasCheckoutError, createAsaasSubscriptionCheckout } from "@/lib/billing/asaas-checkout";
import { checkRateLimit } from "@/lib/security/rate-limit";

const VALID_PLANS = new Set<PlanTier>(["SOLO", "ESTUDIO", "CLINICA"]);

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = checkRateLimit(`billing-checkout:${ip}`, 15, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Muitas tentativas. Aguarde um instante." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  const cookieStore = await cookies();
  const session = await resolveSession(cookieStore.get(SESSION_COOKIE)?.value);
  if (!session) {
    return NextResponse.json({ error: "Faça login para assinar um plano." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const { plan, cpfCnpj } = (body ?? {}) as { plan?: unknown; cpfCnpj?: unknown };
  if (typeof plan !== "string" || !VALID_PLANS.has(plan as PlanTier)) {
    return NextResponse.json({ error: "Plano inválido. Escolha SOLO, ESTUDIO ou CLINICA." }, { status: 400 });
  }

  if (cpfCnpj !== undefined && typeof cpfCnpj !== "string") {
    return NextResponse.json({ error: "CPF/CNPJ inválido." }, { status: 400 });
  }

  try {
    const result = await createAsaasSubscriptionCheckout({
      businessId: session.businessId,
      plan: plan as PlanTier,
      cpfCnpj: cpfCnpj?.trim() || undefined,
    });
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof AsaasCheckoutError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Erro interno ao iniciar checkout." }, { status: 500 });
  }
}
