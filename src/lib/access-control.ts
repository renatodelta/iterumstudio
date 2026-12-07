import type { PlanStatus } from "@prisma/client";

export interface BusinessAccessSnapshot {
  status: string;
  planStatus: PlanStatus;
  trialEndsAt: Date | null;
}

export type AccessDenialReason =
  | "business_inactive"
  | "trial_expired"
  | "subscription_canceled";

export interface AccessCheckResult {
  allowed: boolean;
  reason?: AccessDenialReason;
  warning?: "past_due";
}

/**
 * Evaluates whether a tenant can access protected app routes based on
 * account status, planStatus, and trialEndsAt.
 */
export function evaluateBusinessAccess(
  business: BusinessAccessSnapshot,
  now: Date = new Date()
): AccessCheckResult {
  if (business.status !== "ACTIVE") {
    return { allowed: false, reason: "business_inactive" };
  }

  switch (business.planStatus) {
    case "ACTIVE":
      return { allowed: true };
    case "PAST_DUE":
      return { allowed: true, warning: "past_due" };
    case "TRIAL": {
      if (business.trialEndsAt && business.trialEndsAt <= now) {
        return { allowed: false, reason: "trial_expired" };
      }
      return { allowed: true };
    }
    case "CANCELED":
      return { allowed: false, reason: "subscription_canceled" };
  }
}
