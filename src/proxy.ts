import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { evaluateBusinessAccess } from "@/lib/access-control";
import { SESSION_COOKIE, resolveSession } from "@/lib/auth/session";

/** Headers internos que o cliente nunca pode injetar. */
const INTERNAL_HEADERS = ["x-business-id", "x-user-id", "x-plan-status", "x-plan-warning"];

/**
 * Next.js 16 Proxy (replaces legacy middleware.ts): primeira barreira de
 * autenticação e de acesso por trial/assinatura. NÃO propaga o tenant via
 * header: handlers devem obter o tenant com `requireTenant()`, que re-resolve
 * a sessão pelo cookie.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isApiRoute = pathname.startsWith("/api/app");

  const session = await resolveSession(request.cookies.get(SESSION_COOKIE)?.value);

  if (!session) {
    if (isApiRoute) {
      return NextResponse.json({ error: "Sessão não autenticada." }, { status: 401 });
    }
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete(SESSION_COOKIE);
    return response;
  }

  const access = evaluateBusinessAccess(session.business);
  if (!access.allowed) {
    if (isApiRoute) {
      return NextResponse.json(
        {
          error: "Acesso suspenso. Verifique sua assinatura ou período de teste.",
          reason: access.reason,
        },
        { status: 402 }
      );
    }
    const billingUrl = new URL("/assinatura", request.url);
    if (access.reason) {
      billingUrl.searchParams.set("reason", access.reason);
    }
    return NextResponse.redirect(billingUrl);
  }

  const requestHeaders = new Headers(request.headers);
  for (const header of INTERNAL_HEADERS) requestHeaders.delete(header);
  if (access.warning) {
    requestHeaders.set("x-plan-warning", access.warning);
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/dashboard/:path*", "/onboarding/:path*", "/api/app/:path*"],
};
