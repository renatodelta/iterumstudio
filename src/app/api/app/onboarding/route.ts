import { NextResponse } from "next/server";
import type { Niche } from "@prisma/client";
import { UnauthorizedError, requireTenant } from "@/lib/auth/tenant-context";
import { NICHE_PRESETS } from "@/lib/presets/niches";
import { checkRateLimit } from "@/lib/security/rate-limit";

const VALID_NICHES = new Set<Niche>(["BEAUTY", "EDUCATION", "HEALTH"]);
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

interface DaySchedule {
  active: boolean;
  start: string;
  end: string;
  lunchStart: string;
  lunchEnd: string;
}

function sanitizeWorkingHours(raw: unknown): Record<string, DaySchedule> | null {
  if (!raw || typeof raw !== "object") return null;
  const input = raw as Record<string, unknown>;
  const out: Record<string, DaySchedule> = {};
  for (const day of ["0", "1", "2", "3", "4", "5", "6"]) {
    const entry = input[day];
    if (!entry || typeof entry !== "object") return null;
    const e = entry as Record<string, unknown>;
    const active = Boolean(e.active);
    const start = typeof e.start === "string" && TIME_RE.test(e.start) ? e.start : "09:00";
    const end = typeof e.end === "string" && TIME_RE.test(e.end) ? e.end : "18:00";
    const lunchStart = typeof e.lunchStart === "string" && TIME_RE.test(e.lunchStart) ? e.lunchStart : "";
    const lunchEnd = typeof e.lunchEnd === "string" && TIME_RE.test(e.lunchEnd) ? e.lunchEnd : "";
    out[day] = { active, start, end, lunchStart, lunchEnd };
  }
  return out;
}

export async function GET() {
  try {
    const { businessId, db } = await requireTenant();

    const [business, professionals, services] = await Promise.all([
      db.business.findUnique({
        where: { id: businessId },
        select: {
          id: true,
          name: true,
          niche: true,
          assistantName: true,
          clientLabel: true,
          aiTone: true,
          phone: true,
          address: true,
          minCancelHours: true,
          reminderHoursBefore: true,
          plan: true,
          planStatus: true,
          trialEndsAt: true,
        },
      }),
      db.professional.findMany({
        where: { active: true },
        orderBy: { createdAt: "asc" },
        take: 1,
        select: { id: true, name: true, role: true, workingHours: true },
      }),
      db.service.findMany({
        where: { active: true },
        orderBy: { createdAt: "asc" },
        select: { id: true, name: true, durationMinutes: true, priceCents: true },
      }),
    ]);

    if (!business) {
      return NextResponse.json({ error: "Conta não encontrada." }, { status: 404 });
    }

    return NextResponse.json({
      business,
      professional: professionals[0] ?? null,
      services,
    });
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Erro ao carregar onboarding." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = checkRateLimit(`app-onboarding:${ip}`, 30, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Muitas requisições. Aguarde um instante." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  try {
    const { businessId, db } = await requireTenant();

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
    }

    const payload = (body ?? {}) as Record<string, unknown>;

    // 1. Business fields
    const businessData: Record<string, unknown> = {};
    if (typeof payload.businessName === "string" && payload.businessName.trim().length >= 2) {
      businessData.name = payload.businessName.trim().slice(0, 120);
    }
    if (typeof payload.niche === "string" && VALID_NICHES.has(payload.niche as Niche)) {
      const niche = payload.niche as Niche;
      const preset = NICHE_PRESETS.find((p) => p.niche === niche);
      businessData.niche = niche;
      if (preset) businessData.clientLabel = preset.clientLabel;
    }
    if (typeof payload.assistantName === "string" && payload.assistantName.trim().length >= 2) {
      businessData.assistantName = payload.assistantName.trim().slice(0, 40);
    }
    if (typeof payload.aiTone === "string" && payload.aiTone.trim().length >= 3) {
      businessData.aiTone = payload.aiTone.trim().slice(0, 160);
    }
    if (typeof payload.phone === "string") {
      businessData.phone = payload.phone.trim().slice(0, 30) || null;
    }
    if (typeof payload.address === "string") {
      businessData.address = payload.address.trim().slice(0, 200) || null;
    }
    if (typeof payload.minCancelHours === "number" && Number.isFinite(payload.minCancelHours)) {
      businessData.minCancelHours = Math.max(0, Math.min(72, Math.round(payload.minCancelHours)));
    }
    if (
      typeof payload.reminderHoursBefore === "number" &&
      Number.isFinite(payload.reminderHoursBefore)
    ) {
      businessData.reminderHoursBefore = Math.max(
        1,
        Math.min(72, Math.round(payload.reminderHoursBefore))
      );
    }

    if (Object.keys(businessData).length > 0) {
      await db.business.update({
        where: { id: businessId },
        data: businessData,
      });
    }

    // 2. Working hours on primary professional
    if (payload.workingHours !== undefined) {
      const cleanHours = sanitizeWorkingHours(payload.workingHours);
      if (!cleanHours) {
        return NextResponse.json({ error: "Horários de atendimento inválidos." }, { status: 400 });
      }
      const existingProf = await db.professional.findFirst({
        where: { active: true },
        orderBy: { createdAt: "asc" },
        select: { id: true },
      });
      if (existingProf) {
        await db.professional.update({
          where: { id: existingProf.id },
          data: {
            workingHours: cleanHours as unknown as object,
            ...(typeof payload.professionalName === "string" &&
            payload.professionalName.trim().length >= 2
              ? { name: payload.professionalName.trim().slice(0, 100) }
              : {}),
          },
        });
      }
    }

    // 3. Services list
    if (Array.isArray(payload.services)) {
      const validServices = payload.services
        .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === "object"))
        .map((s) => ({
          id: typeof s.id === "string" && s.id.length > 0 ? s.id : undefined,
          name: typeof s.name === "string" ? s.name.trim().slice(0, 100) : "",
          durationMinutes:
            typeof s.durationMinutes === "number" && Number.isFinite(s.durationMinutes)
              ? Math.max(10, Math.min(480, Math.round(s.durationMinutes)))
              : 30,
          priceCents:
            typeof s.priceCents === "number" && Number.isFinite(s.priceCents) && s.priceCents >= 0
              ? Math.round(s.priceCents)
              : null,
        }))
        .filter((s) => s.name.length >= 2);

      if (validServices.length === 0) {
        return NextResponse.json(
          { error: "Cadastre pelo menos 1 serviço ativo." },
          { status: 400 }
        );
      }

      const currentServices = await db.service.findMany({
        where: { active: true },
        select: { id: true },
      });
      const currentIds = new Set(currentServices.map((c) => c.id));
      const keptIds = new Set<string>();

      for (const svc of validServices) {
        if (svc.id && currentIds.has(svc.id)) {
          await db.service.update({
            where: { id: svc.id },
            data: {
              name: svc.name,
              durationMinutes: svc.durationMinutes,
              priceCents: svc.priceCents,
              active: true,
            },
          });
          keptIds.add(svc.id);
        } else {
          const created = await db.service.create({
            data: {
              businessId,
              name: svc.name,
              durationMinutes: svc.durationMinutes,
              priceCents: svc.priceCents,
              active: true,
            },
            select: { id: true },
          });
          keptIds.add(created.id);
        }
      }

      const toDeactivate = currentServices.filter((c) => !keptIds.has(c.id)).map((c) => c.id);
      if (toDeactivate.length > 0) {
        await db.service.updateMany({
          where: { id: { in: toDeactivate } },
          data: { active: false },
        });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Erro ao salvar configurações." }, { status: 500 });
  }
}
