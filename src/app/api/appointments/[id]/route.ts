import { NextRequest, NextResponse } from 'next/server';
import { requireTenant, UnauthorizedError } from '@/lib/auth/tenant-context';
import { SchedulingRuleError } from '@/lib/scheduling/rules';
import { modifyAppointment } from '@/lib/scheduling/service';
import { isUuid, validateModifyAppointment } from '@/lib/scheduling/validation';
import { checkRateLimit } from '@/lib/security/rate-limit';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { businessId, db } = await requireTenant();
    const rate = checkRateLimit(`appointments:modify:${businessId}`, 30, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Muitas requisições. Tente novamente em instantes.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
      );
    }
    const { id } = await context.params;

    if (!isUuid(id)) {
      return NextResponse.json({ error: 'ID de agendamento inválido.' }, { status: 400 });
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: 'JSON inválido no corpo da requisição.' }, { status: 400 });
    }
    const parsed = validateModifyAppointment(body);

    if (typeof parsed === 'string') {
      return NextResponse.json({ error: parsed }, { status: 400 });
    }

    const appointment = await modifyAppointment(
      db,
      businessId,
      id,
      parsed.action,
      parsed.newStartTime
    );

    return NextResponse.json({ appointment }, { status: 200 });
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    if (err instanceof SchedulingRuleError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: err.statusCode });
    }
    return NextResponse.json({ error: 'Erro interno ao atualizar agendamento.' }, { status: 500 });
  }
}
