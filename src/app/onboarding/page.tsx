import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, resolveSession } from "@/lib/auth/session";
import { tenantDb } from "@/lib/tenant-db";
import {
  OnboardingWizard,
  type DaySchedule,
  type OnboardingInitialData,
} from "@/components/onboarding/OnboardingWizard";

export const dynamic = "force-dynamic";

const DEFAULT_WORKING_HOURS: Record<string, DaySchedule> = {
  "1": { active: true, start: "09:00", end: "18:00", lunchStart: "12:00", lunchEnd: "13:00" },
  "2": { active: true, start: "09:00", end: "18:00", lunchStart: "12:00", lunchEnd: "13:00" },
  "3": { active: true, start: "09:00", end: "18:00", lunchStart: "12:00", lunchEnd: "13:00" },
  "4": { active: true, start: "09:00", end: "18:00", lunchStart: "12:00", lunchEnd: "13:00" },
  "5": { active: true, start: "09:00", end: "18:00", lunchStart: "12:00", lunchEnd: "13:00" },
  "6": { active: false, start: "09:00", end: "13:00", lunchStart: "", lunchEnd: "" },
  "0": { active: false, start: "09:00", end: "13:00", lunchStart: "", lunchEnd: "" },
};

export default async function OnboardingPage() {
  const cookieStore = await cookies();
  const session = await resolveSession(cookieStore.get(SESSION_COOKIE)?.value);
  if (!session) {
    redirect("/login");
  }

  const db = tenantDb(session.businessId);
  const [business, professional, services] = await Promise.all([
    db.business.findUnique({
      where: { id: session.businessId },
      select: {
        name: true,
        niche: true,
        assistantName: true,
        aiTone: true,
        phone: true,
        address: true,
        minCancelHours: true,
        reminderHoursBefore: true,
        planStatus: true,
        trialEndsAt: true,
      },
    }),
    db.professional.findFirst({
      where: { active: true },
      orderBy: { createdAt: "asc" },
      select: { name: true, workingHours: true },
    }),
    db.service.findMany({
      where: { active: true },
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, durationMinutes: true, priceCents: true },
    }),
  ]);

  if (!business) {
    redirect("/login");
  }

  const rawHours =
    professional?.workingHours &&
    typeof professional.workingHours === "object" &&
    !Array.isArray(professional.workingHours)
      ? (professional.workingHours as unknown as Record<string, DaySchedule>)
      : DEFAULT_WORKING_HOURS;

  const initial: OnboardingInitialData = {
    business: {
      name: business.name,
      niche: business.niche,
      assistantName: business.assistantName,
      aiTone: business.aiTone,
      phone: business.phone ?? "",
      address: business.address ?? "",
      minCancelHours: business.minCancelHours,
      reminderHoursBefore: business.reminderHoursBefore,
      planStatus: business.planStatus,
      trialEndsAtIso: business.trialEndsAt ? business.trialEndsAt.toISOString() : null,
    },
    professionalName: professional?.name ?? business.name,
    workingHours: rawHours,
    services:
      services.length > 0
        ? services
        : [{ name: "Atendimento Padrão", durationMinutes: 50, priceCents: 12000 }],
  };

  return <OnboardingWizard initial={initial} />;
}
