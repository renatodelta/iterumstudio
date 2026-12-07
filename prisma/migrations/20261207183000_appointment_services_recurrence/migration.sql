-- =============================================================================
-- Serviços combinados (BEAUTY) + recorrência semanal (HEALTH)
-- + proteção anti double-booking incluindo agendamentos REMARCADO (ativos).
-- =============================================================================

-- AlterTable: appointments
ALTER TABLE "appointments"
  ADD COLUMN "recurrence_group_id" TEXT,
  ADD COLUMN "recurrence_rule" TEXT;

-- CreateTable: appointment_services (com FKs compostas para isolamento por tenant)
CREATE TABLE "appointment_services" (
    "id" TEXT NOT NULL,
    "business_id" TEXT NOT NULL,
    "appointment_id" TEXT NOT NULL,
    "service_id" TEXT NOT NULL,
    "duration_minutes" INTEGER NOT NULL,
    "price_cents" INTEGER,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "appointment_services_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "appointment_services_business_id_appointment_id_idx" ON "appointment_services"("business_id", "appointment_id");
CREATE UNIQUE INDEX "appointment_services_appointment_id_service_id_sort_order_key" ON "appointment_services"("appointment_id", "service_id", "sort_order");
CREATE INDEX "appointments_business_id_recurrence_group_id_idx" ON "appointments"("business_id", "recurrence_group_id");
CREATE UNIQUE INDEX "appointments_id_business_id_key" ON "appointments"("id", "business_id");

-- AddForeignKey (compostas com business_id)
ALTER TABLE "appointment_services"
  ADD CONSTRAINT "appointment_services_appointment_id_business_id_fkey"
  FOREIGN KEY ("appointment_id", "business_id") REFERENCES "appointments"("id", "business_id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "appointment_services"
  ADD CONSTRAINT "appointment_services_service_id_business_id_fkey"
  FOREIGN KEY ("service_id", "business_id") REFERENCES "services"("id", "business_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Tenant imutável também em appointment_services
CREATE TRIGGER "appointment_services_tenant_immutable"
  BEFORE UPDATE OF "business_id" ON "appointment_services"
  FOR EACH ROW EXECUTE FUNCTION "prevent_tenant_change"();

-- Remarcação atualiza o horário in-place com status = 'REMARCADO' (horário ativo).
-- Apenas 'CANCELADO' libera a agenda do profissional.
ALTER TABLE "appointments" DROP CONSTRAINT "appointments_no_overlap_excl";
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_no_overlap_excl"
  EXCLUDE USING gist (
    "business_id" WITH =,
    "professional_id" WITH =,
    tsrange("start_time", "end_time", '[)') WITH &&
  ) WHERE ("status" <> 'CANCELADO');
