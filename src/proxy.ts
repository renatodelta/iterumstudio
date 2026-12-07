import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { evaluateBusinessAccess } from "@/lib/access-control";

export const BUSINESS_SESSION_COOKIE = "iterum_business_id";

/**
 * Next.js 16 Proxy (replaces legacy middleware.ts) enforcing tenant session
 * and trial/subscription access on protected app and API routes.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isApiRoute = pathname.startsWith("/api/app");
  const businessId = request.cookies.get(BUSINESS_SESSION_COOKIE)?.value;

  if (!businessId) {
    if (isApiRoute) {
      return NextResponse.json(
        { error: "Sessão não autenticada." },
        { status: 401 }
      );
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const business = await prisma.business.findUnique({
    where: { id: businessId },
    select: {
      id: true,
      status: true,
      planStatus: true,
      trialEndsAt: true,
    },
  });

  if (!business) {
    if (isApiRoute) {
      return NextResponse.json(
        { error: "Conta não encontrada." },
        { status: 401 }
      );
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const access = evaluateBusinessAccess(business);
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
  requestHeaders.set("x-business-id", business.id);
  requestHeaders.set("x-plan-status", business.planStatus);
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
