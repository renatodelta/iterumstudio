import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, resolveSession } from "@/lib/auth/session";
import { tenantDb } from "@/lib/tenant-db";
import { AssinaturaClient } from "@/components/billing/AssinaturaClient";

export const dynamic = "force-dynamic";

export default async function AssinaturaPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const cookieStore = await cookies();
  const session = await resolveSession(cookieStore.get(SESSION_COOKIE)?.value);
  if (!session) {
    redirect("/login");
  }

  const db = tenantDb(session.businessId);
  const business = await db.business.findUnique({
    where: { id: session.businessId },
    select: {
      name: true,
      plan: true,
      planStatus: true,
      isFounder: true,
      trialEndsAt: true,
    },
  });

  if (!business) {
    redirect("/login");
  }

  const { reason } = await searchParams;

  return (
    <AssinaturaClient
      businessName={business.name}
      currentPlan={business.plan}
      planStatus={business.planStatus}
      isFounder={business.isFounder}
      trialEndsAtIso={business.trialEndsAt ? business.trialEndsAt.toISOString() : null}
      reason={reason}
    />
  );
}
