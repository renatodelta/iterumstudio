import { cookies } from "next/headers";
import { evaluateBusinessAccess } from "@/lib/access-control";
import { SESSION_COOKIE, resolveSession } from "@/lib/auth/session";
import { tenantDb, type TenantDb } from "@/lib/tenant-db";

export class UnauthorizedError extends Error {
  readonly status: 401 | 402;
  constructor(status: 401 | 402, message: string) {
    super(message);
    this.status = status;
  }
}

export interface TenantContext {
  businessId: string;
  userId: string;
  db: TenantDb;
}

/**
 * Ponto ÚNICO para obter o tenant em Route Handlers, Server Components e
 * Server Functions. Re-resolve a sessão pelo cookie (não confia em headers
 * repassados pelo proxy) e devolve um client já preso ao tenant.
 */
export async function requireTenant(): Promise<TenantContext> {
  const cookieStore = await cookies();
  const session = await resolveSession(cookieStore.get(SESSION_COOKIE)?.value);
  if (!session) throw new UnauthorizedError(401, "Sessão não autenticada.");

  const access = evaluateBusinessAccess(session.business);
  if (!access.allowed) throw new UnauthorizedError(402, "Acesso suspenso.");

  return {
    businessId: session.businessId,
    userId: session.userId,
    db: tenantDb(session.businessId),
  };
}
