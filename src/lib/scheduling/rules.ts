import { Niche } from '@prisma/client';

export class SchedulingRuleError extends Error {
  readonly code: string;
  readonly statusCode: number;

  constructor(code: string, message: string, statusCode = 422) {
    super(message);
    this.name = 'SchedulingRuleError';
    this.code = code;
    this.statusCode = statusCode;
  }
}

export interface ServiceDurationItem {
  id: string;
  durationMinutes: number;
  priceCents: number | null;
}

/**
 * BEAUTY: soma automática da duração (e preço) para múltiplos serviços combinados.
 * Para outros nichos, também funciona de forma uniforme quando há 1 ou mais serviços.
 */
export function calculateCombinedServices(services: ServiceDurationItem[]): {
  totalDurationMinutes: number;
  totalPriceCents: number;
} {
  if (services.length === 0) {
    throw new SchedulingRuleError(
      'NO_SERVICES_SELECTED',
      'Selecione pelo menos um serviço para agendar.'
    );
  }

  let totalDurationMinutes = 0;
  let totalPriceCents = 0;

  for (const service of services) {
    if (!Number.isFinite(service.durationMinutes) || service.durationMinutes <= 0) {
      throw new SchedulingRuleError(
        'INVALID_SERVICE_DURATION',
        'A duração do serviço deve ser maior que zero.'
      );
    }
    totalDurationMinutes += service.durationMinutes;
    totalPriceCents += service.priceCents ?? 0;
  }

  return { totalDurationMinutes, totalPriceCents };
}

/**
 * EDUCATION: bloqueio de remarcação/cancelamento por antecedência mínima.
 * Respeita `minCancelHours` configurado no tenant.
 */
export function assertCanModifyAppointment(params: {
  niche: Niche;
  minCancelHours: number;
  startTime: Date;
  now?: Date;
}): void {
  const now = params.now ?? new Date();
  const minHours = Math.max(0, params.minCancelHours);

  if (params.startTime.getTime() <= now.getTime()) {
    throw new SchedulingRuleError(
      'APPOINTMENT_ALREADY_STARTED',
      'Não é possível alterar ou cancelar um horário que já começou ou passou.'
    );
  }

  if (params.niche === 'EDUCATION' && minHours > 0) {
    const diffMs = params.startTime.getTime() - now.getTime();
    const minMs = minHours * 60 * 60 * 1000;

    if (diffMs < minMs) {
      throw new SchedulingRuleError(
        'MIN_CANCEL_HOURS_VIOLATION',
        `Alterações ou cancelamentos exigem antecedência mínima de ${minHours}h.`
      );
    }
  }
}

export interface WeeklyOccurrence {
  startTime: Date;
  endTime: Date;
}

const MAX_RECURRENCE_WEEKS = 24;

/**
 * HEALTH: gera ocorrências semanais recorrentes a partir do horário inicial.
 */
export function generateWeeklyOccurrences(params: {
  startTime: Date;
  durationMinutes: number;
  weeksCount: number;
}): WeeklyOccurrence[] {
  const { startTime, durationMinutes, weeksCount } = params;

  if (!Number.isInteger(weeksCount) || weeksCount < 1 || weeksCount > MAX_RECURRENCE_WEEKS) {
    throw new SchedulingRuleError(
      'INVALID_RECURRENCE_WEEKS',
      `A recorrência semanal deve ser entre 1 e ${MAX_RECURRENCE_WEEKS} semanas.`
    );
  }

  const occurrences: WeeklyOccurrence[] = [];
  const durationMs = durationMinutes * 60 * 1000;
  const weekMs = 7 * 24 * 60 * 60 * 1000;

  for (let i = 0; i < weeksCount; i++) {
    const occStart = new Date(startTime.getTime() + i * weekMs);
    const occEnd = new Date(occStart.getTime() + durationMs);
    occurrences.push({ startTime: occStart, endTime: occEnd });
  }

  return occurrences;
}
