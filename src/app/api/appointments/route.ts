import { NextRequest, NextResponse } from 'next/server';
import { requireTenant, UnauthorizedError } from '@/lib/auth/tenant-context';
import { SchedulingRuleError } from '@/lib/scheduling/rules';
import { createAppointment } from '@/lib/scheduling/service';
import { validateCreateAppointment } from '@/lib/scheduling/validation';

export async function POST(req: NextRequest) {
  try {
    const { businessId, db } = await requireTenant();
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: 'JSON inválido no corpo da requisição.' }, { status: 400 });
    }
    const parsed = validateCreateAppointment(body);

    if (typeof parsed === 'string') {
      return NextResponse.json({ error: parsed }, { status: 400 });
    }

    const appointments = await createAppointment(db, businessId, parsed);

    return NextResponse.json({ appointments }, { status: 201 });
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    if (err instanceof SchedulingRuleError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: err.statusCode });
    }
    return NextResponse.json({ error: 'Erro interno ao criar agendamento.' }, { status: 500 });
  }
}
