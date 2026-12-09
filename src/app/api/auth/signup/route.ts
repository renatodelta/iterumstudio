import { randomBytes, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import type { Niche } from "@prisma/client";
import { sendMetaCapiEvent } from "@/lib/analytics/meta-capi";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth/password";
import { SESSION_COOKIE, createSession, sessionCookieOptions } from "@/lib/auth/session";
import { NICHE_PRESETS } from "@/lib/presets/niches";
import { checkRateLimit } from "@/lib/security/rate-limit";

const VALID_NICHES = new Set<Niche>(["BEAUTY", "EDUCATION", "HEALTH"]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TRIAL_DAYS = 7;
const CURRENT_TERMS_VERSION = "2026-12-08";

function slugify(value: string): string {
  const base = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const suffix = randomBytes(3).toString("hex");
  return `${base || "negocio"}-${suffix}`;
}

function parsePriceCents(priceLabel: string): number | null {
  const match = /R\$\s*([\d.,]+)/i.exec(priceLabel);
  if (!match) return null;
  const numeric = Number(match[1].replace(/\./g, "").replace(",", "."));
  return Number.isFinite(numeric) ? Math.round(numeric * 100) : null;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = checkRateLimit(`auth-signup:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Muitas tentativas de cadastro. Aguarde um minuto." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const { ownerName, businessName, email, password, phone, niche, acceptedTerms } = (body ?? {}) as Record<
    string,
    unknown
  >;

  if (acceptedTerms !== true) {
    return NextResponse.json(
      { error: "É obrigatório aceitar os Termos de Uso e a Política de Privacidade." },
      { status: 400 }
    );
  }

  if (typeof ownerName !== "string" || ownerName.trim().length < 2 || ownerName.length > 100) {
    return NextResponse.json({ error: "Informe seu nome completo." }, { status: 400 });
  }
  if (typeof businessName !== "string" || businessName.trim().length < 2 || businessName.length > 120) {
    return NextResponse.json({ error: "Informe o nome do seu negócio ou consultório." }, { status: 400 });
  }
  if (typeof email !== "string" || !EMAIL_RE.test(email.trim()) || email.length > 180) {
    return NextResponse.json({ error: "Informe um e-mail válido." }, { status: 400 });
  }
  if (typeof password !== "string" || password.length < 8 || password.length > 256) {
    return NextResponse.json({ error: "A senha deve ter pelo menos 8 caracteres." }, { status: 400 });
  }

  const resolvedNiche: Niche =
    typeof niche === "string" && VALID_NICHES.has(niche as Niche) ? (niche as Niche) : "BEAUTY";
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    select: { id: true },
  });
  const existingBusiness = await prisma.business.findUnique({
    where: { email: normalizedEmail },
    select: { id: true },
  });
  if (existingUser || existingBusiness) {
    return NextResponse.json(
      { error: "Já existe uma conta cadastrada com este e-mail." },
      { status: 409 }
    );
  }

  const preset = NICHE_PRESETS.find((p) => p.niche === resolvedNiche) ?? NICHE_PRESETS[0];
  const passwordHash = await hashPassword(password);
  const trialEndsAt = new Date(Date.now() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
  const cleanPhone = typeof phone === "string" ? phone.trim().slice(0, 30) : null;

  const created = await prisma.$transaction(async (tx) => {
    const business = await tx.business.create({
      data: {
        slug: slugify(businessName),
        name: businessName.trim(),
        niche: resolvedNiche,
        assistantName: "Sofia",
        clientLabel: preset.clientLabel,
        aiTone: preset.aiTone,
        intakeQuestions: preset.intakeQuestions,
        phone: cleanPhone || null,
        email: normalizedEmail,
        minCancelHours: preset.minCancelHours,
        planStatus: "TRIAL",
        trialEndsAt,
        plan: "SOLO",
      },
      select: { id: true },
    });

    const user = await tx.user.create({
      data: {
        businessId: business.id,
        name: ownerName.trim(),
        email: normalizedEmail,
        passwordHash,
        role: "OWNER",
        acceptedTermsAt: new Date(),
        termsVersion: CURRENT_TERMS_VERSION,
      },
      select: { id: true },
    });

    await tx.professional.create({
      data: {
        businessId: business.id,
        name: ownerName.trim(),
        role: preset.professionalRole,
      },
    });

    await tx.service.createMany({
      data: preset.services.map((svc) => ({
        businessId: business.id,
        name: svc.name,
        durationMinutes: svc.durationMinutes,
        priceCents: parsePriceCents(svc.priceLabel),
        active: true,
      })),
    });

    return { businessId: business.id, userId: user.id };
  });

  const { token, expiresAt } = await createSession({
    userId: created.userId,
    businessId: created.businessId,
    userAgent: request.headers.get("user-agent"),
  });

  const trackingEventId = randomUUID();
  const userAgent = request.headers.get("user-agent");
  const referer = request.headers.get("referer") || undefined;

  await Promise.allSettled([
    sendMetaCapiEvent({
      eventName: "CompleteRegistration",
      eventId: trackingEventId,
      eventSourceUrl: referer,
      clientIp: ip,
      userAgent,
      email: normalizedEmail,
      phone: cleanPhone,
      customData: { content_name: resolvedNiche },
    }),
    sendMetaCapiEvent({
      eventName: "StartTrial",
      eventId: `${trackingEventId}-trial`,
      eventSourceUrl: referer,
      clientIp: ip,
      userAgent,
      email: normalizedEmail,
      phone: cleanPhone,
      customData: { content_name: resolvedNiche, value: 0, currency: "BRL" },
    }),
  ]);

  const response = NextResponse.json(
    { ok: true, redirectTo: "/onboarding", trackingEventId },
    { status: 201 }
  );
  response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions(expiresAt));
  return response;
}
