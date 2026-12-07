const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: unknown): value is string {
  return typeof value === 'string' && UUID_RE.test(value);
}

export function parseIsoDate(value: unknown): Date | null {
  if (typeof value !== 'string') return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export interface ParsedCreateAppointment {
  customerId: string;
  professionalId: string;
  serviceIds: string[];
  startTime: Date;
  recurrenceWeeks?: number;
  notes?: string;
}

export function validateCreateAppointment(body: unknown): ParsedCreateAppointment | string {
  if (!body || typeof body !== 'object') return 'Corpo da requisição inválido.';
  const b = body as Record<string, unknown>;

  if (!isUuid(b.customerId)) return 'customerId inválido.';
  if (!isUuid(b.professionalId)) return 'professionalId inválido.';
  if (!Array.isArray(b.serviceIds) || b.serviceIds.length < 1 || b.serviceIds.length > 10) {
    return 'serviceIds deve conter entre 1 e 10 serviços.';
  }
  if (!b.serviceIds.every(isUuid)) return 'Todos os serviceIds devem ser UUIDs válidos.';

  const startTime = parseIsoDate(b.startTime);
  if (!startTime) return 'startTime inválido (use formato ISO-8601).';

  let recurrenceWeeks: number | undefined;
  if (b.recurrenceWeeks !== undefined) {
    if (
      typeof b.recurrenceWeeks !== 'number' ||
      !Number.isInteger(b.recurrenceWeeks) ||
      b.recurrenceWeeks < 1 ||
      b.recurrenceWeeks > 24
    ) {
      return 'recurrenceWeeks deve ser um inteiro entre 1 e 24.';
    }
    recurrenceWeeks = b.recurrenceWeeks;
  }

  let notes: string | undefined;
  if (b.notes !== undefined) {
    if (typeof b.notes !== 'string' || b.notes.length > 500) {
      return 'notes deve ser um texto de até 500 caracteres.';
    }
    notes = b.notes;
  }

  return {
    customerId: b.customerId,
    professionalId: b.professionalId,
    serviceIds: b.serviceIds,
    startTime,
    recurrenceWeeks,
    notes,
  };
}

export interface ParsedModifyAppointment {
  action: 'CANCEL' | 'RESCHEDULE';
  newStartTime?: Date;
}

export function validateModifyAppointment(body: unknown): ParsedModifyAppointment | string {
  if (!body || typeof body !== 'object') return 'Corpo da requisição inválido.';
  const b = body as Record<string, unknown>;

  if (b.action !== 'CANCEL' && b.action !== 'RESCHEDULE') {
    return 'action deve ser CANCEL ou RESCHEDULE.';
  }

  let newStartTime: Date | undefined;
  if (b.newStartTime !== undefined) {
    const parsed = parseIsoDate(b.newStartTime);
    if (!parsed) return 'newStartTime inválido (use formato ISO-8601).';
    newStartTime = parsed;
  }

  return { action: b.action, newStartTime };
}
