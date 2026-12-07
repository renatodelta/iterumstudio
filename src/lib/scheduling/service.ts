import { randomUUID } from 'crypto';
import { Prisma } from '@prisma/client';
import type { TenantDb } from '@/lib/tenant-db';
import {
  assertCanModifyAppointment,
  calculateCombinedServices,
  generateWeeklyOccurrences,
  SchedulingRuleError,
} from '@/lib/scheduling/rules';

export interface CreateAppointmentInput {
  customerId: string;
  professionalId: string;
  serviceIds: string[];
  startTime: Date;
  recurrenceWeeks?: number;
  notes?: string;
}

function isBookingConflictError(err: unknown): boolean {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    // P2002 (unique) or P2004/23P01 (Postgres EXCLUDE USING gist)
    if (err.code === 'P2002') return true;
    const msg = err.message ?? '';
    return msg.includes('23P01') || msg.includes('exclusion');
  }
  return false;
}

export async function createAppointment(
  db: TenantDb,
  businessId: string,
  input: CreateAppointmentInput
) {
  const { customerId, professionalId, serviceIds, startTime, notes } = input;
  const recurrenceWeeks = input.recurrenceWeeks ?? 1;

  const business = await db.business.findUniqueOrThrow({
    where: { id: businessId },
    select: { id: true, niche: true },
  });

  if (recurrenceWeeks > 1 && business.niche !== 'HEALTH') {
    throw new SchedulingRuleError(
      'RECURRENCE_NOT_SUPPORTED',
      'Agendamento recorrente semanal está disponível apenas para o nicho Saúde.'
    );
  }

  const [customer, professional, services] = await Promise.all([
    db.customer.findFirst({ where: { id: customerId }, select: { id: true } }),
    db.professional.findFirst({
      where: { id: professionalId, active: true },
      select: { id: true },
    }),
    db.service.findMany({
      where: { id: { in: serviceIds }, active: true },
      select: { id: true, durationMinutes: true, priceCents: true },
    }),
  ]);

  if (!customer) {
    throw new SchedulingRuleError('CUSTOMER_NOT_FOUND', 'Cliente não encontrado.', 404);
  }
  if (!professional) {
    throw new SchedulingRuleError('PROFESSIONAL_NOT_FOUND', 'Profissional não encontrado.', 404);
  }

  const serviceMap = new Map(services.map((s) => [s.id, s]));
  const orderedServices = serviceIds.map((id) => serviceMap.get(id)).filter((s): s is NonNullable<typeof s> => Boolean(s));

  if (orderedServices.length !== serviceIds.length) {
    throw new SchedulingRuleError('SERVICE_NOT_FOUND', 'Um ou mais serviços não foram encontrados.', 404);
  }

  const { totalDurationMinutes } = calculateCombinedServices(orderedServices);
  if (startTime.getTime() <= Date.now()) {
    throw new SchedulingRuleError(
      'START_TIME_IN_PAST',
      'Não é possível agendar em um horário que já passou.'
    );
  }
  const occurrences = generateWeeklyOccurrences({
    startTime,
    durationMinutes: totalDurationMinutes,
    weeksCount: recurrenceWeeks,
  });

  const recurrenceGroupId = recurrenceWeeks > 1 ? randomUUID() : null;
  const recurrenceRule = recurrenceWeeks > 1 ? 'WEEKLY' : null;
  const primaryServiceId = orderedServices[0].id;

  return db.$transaction(async (tx) => {
    const created = [];

    for (const occ of occurrences) {
      const conflict = await tx.appointment.findFirst({
        where: {
          professionalId,
          status: { in: ['AGENDADO', 'CONFIRMADO', 'REMARCADO'] },
          startTime: { lt: occ.endTime },
          endTime: { gt: occ.startTime },
        },
        select: { id: true },
      });

      if (conflict) {
        throw new SchedulingRuleError(
          'TIME_SLOT_CONFLICT',
          `Horário indisponível em ${occ.startTime.toISOString()}.`,
          409
        );
      }

      const appointment = await tx.appointment.create({
        data: {
          businessId,
          customerId,
          professionalId,
          serviceId: primaryServiceId,
          startTime: occ.startTime,
          endTime: occ.endTime,
          status: 'AGENDADO',
          recurrenceGroupId,
          recurrenceRule,
          notes: notes ?? null,
          appointmentServices: {
            create: orderedServices.map((svc, idx) => ({
              serviceId: svc.id,
              durationMinutes: svc.durationMinutes,
              priceCents: svc.priceCents,
              sortOrder: idx,
            })),
          },
        },
        include: { appointmentServices: true },
      });

      created.push(appointment);
    }

    return created;
  }).catch((err) => {
    if (isBookingConflictError(err)) {
      throw new SchedulingRuleError('TIME_SLOT_CONFLICT', 'Horário indisponível.', 409);
    }
    throw err;
  });
}

export async function modifyAppointment(
  db: TenantDb,
  businessId: string,
  appointmentId: string,
  action: 'CANCEL' | 'RESCHEDULE',
  newStartTime?: Date
) {
  const [business, appointment] = await Promise.all([
    db.business.findUniqueOrThrow({
      where: { id: businessId },
      select: { niche: true, minCancelHours: true },
    }),
    db.appointment.findFirst({
      where: { id: appointmentId },
      select: {
        id: true,
        professionalId: true,
        startTime: true,
        endTime: true,
        status: true,
      },
    }),
  ]);

  if (!appointment) {
    throw new SchedulingRuleError('APPOINTMENT_NOT_FOUND', 'Agendamento não encontrado.', 404);
  }

  if (appointment.status === 'CANCELADO') {
    throw new SchedulingRuleError('ALREADY_CANCELED', 'Este agendamento já foi cancelado.');
  }

  assertCanModifyAppointment({
    niche: business.niche,
    minCancelHours: business.minCancelHours,
    startTime: appointment.startTime,
  });

  if (action === 'CANCEL') {
    return db.appointment.update({
      where: { id: appointment.id },
      data: { status: 'CANCELADO' },
    });
  }

  if (!newStartTime) {
    throw new SchedulingRuleError('NEW_START_TIME_REQUIRED', 'Informe o novo horário para remarcação.', 400);
  }

  if (newStartTime.getTime() <= Date.now()) {
    throw new SchedulingRuleError(
      'START_TIME_IN_PAST',
      'O novo horário deve ser no futuro.'
    );
  }

  const durationMs = appointment.endTime.getTime() - appointment.startTime.getTime();
  const newEndTime = new Date(newStartTime.getTime() + durationMs);

  return db.$transaction(async (tx) => {
    const conflict = await tx.appointment.findFirst({
      where: {
        id: { not: appointment.id },
        professionalId: appointment.professionalId,
        status: { in: ['AGENDADO', 'CONFIRMADO', 'REMARCADO'] },
        startTime: { lt: newEndTime },
        endTime: { gt: newStartTime },
      },
      select: { id: true },
    });

    if (conflict) {
      throw new SchedulingRuleError('TIME_SLOT_CONFLICT', 'O novo horário está indisponível.', 409);
    }

    return tx.appointment.update({
      where: { id: appointment.id },
      data: {
        startTime: newStartTime,
        endTime: newEndTime,
        status: 'REMARCADO',
      },
    });
  }).catch((err) => {
    if (isBookingConflictError(err)) {
      throw new SchedulingRuleError('TIME_SLOT_CONFLICT', 'O novo horário está indisponível.', 409);
    }
    throw err;
  });
}
