import { createHash, randomBytes } from "node:crypto";
import { prisma } from "@/lib/prisma";

/**
 * Sessões opacas armazenadas no banco.
 *
 * - O cookie carrega um token aleatório de 256 bits; o banco guarda apenas o
 *   sha256 dele (vazamento do banco não permite sequestrar sessões).
 * - O tenant (businessId) é derivado EXCLUSIVAMENTE da sessão no servidor.
 *   Nunca aceite businessId vindo de cookie, header, query ou body.
 * - Logout/revogação = apagar a linha.
 */

export const SESSION_COOKIE = "iterum_session";
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 dias

export function hashSessionToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function sessionCookieOptions(expiresAt: Date) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    expires: expiresAt,
  };
}

export async function createSession(params: {
  userId: string;
  businessId: string;
  userAgent?: string | null;
}): Promise<{ token: string; expiresAt: Date }> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await prisma.session.create({
    data: {
      tokenHash: hashSessionToken(token),
      userId: params.userId,
      businessId: params.businessId, // FK composta garante que o user é deste tenant
      expiresAt,
      userAgent: params.userAgent?.slice(0, 255) ?? null,
    },
  });
  return { token, expiresAt };
}

export interface ResolvedSession {
  sessionId: string;
  userId: string;
  businessId: string;
  business: {
    id: string;
    status: "ACTIVE" | "SUSPENDED";
    planStatus: "TRIAL" | "ACTIVE" | "PAST_DUE" | "CANCELED";
    trialEndsAt: Date | null;
  };
}

/** Resolve o token do cookie em sessão válida (não expirada), ou null. */
export async function resolveSession(token: string | undefined | null): Promise<ResolvedSession | null> {
  if (!token || token.length < 32 || token.length > 128) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashSessionToken(token) },
    select: {
      id: true,
      userId: true,
      businessId: true,
      expiresAt: true,
      business: { select: { id: true, status: true, planStatus: true, trialEndsAt: true } },
    },
  });

  if (!session) return null;
  if (session.expiresAt <= new Date()) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => undefined);
    return null;
  }

  return {
    sessionId: session.id,
    userId: session.userId,
    businessId: session.businessId,
    business: session.business,
  };
}

export async function destroySession(token: string | undefined | null): Promise<void> {
  if (!token) return;
  await prisma.session.deleteMany({ where: { tokenHash: hashSessionToken(token) } });
}
