-- =============================================================================
-- Isolamento multi-tenant + billing (Asaas) + idempotência de webhooks
-- Escrita à mão para PRESERVAR dados existentes (conversões com USING e
-- RENAME em vez de DROP/ADD gerados pelo Prisma).
-- =============================================================================

-- Extensão necessária para a constraint anti double-booking (EXCLUDE com "=" em TEXT)
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
CREATE TYPE "PlanTier" AS ENUM ('SOLO', 'ESTUDIO', 'CLINICA');
CREATE TYPE "BusinessStatus" AS ENUM ('ACTIVE', 'SUSPENDED');
CREATE TYPE "UserRole" AS ENUM ('OWNER', 'STAFF');
CREATE TYPE "AppointmentStatus" AS ENUM ('AGENDADO', 'CONFIRMADO', 'CANCELADO', 'REMARCADO');
CREATE TYPE "MessageDirection" AS ENUM ('INBOUND', 'OUTBOUND');
CREATE TYPE "WebhookProvider" AS ENUM ('ASAAS', 'WHATSAPP');
CREATE TYPE "WebhookStatus" AS ENUM ('RECEIVED', 'PROCESSED', 'FAILED', 'IGNORED');

-- ---------------------------------------------------------------------------
-- FKs simples antigas (serão recriadas como compostas)
-- ---------------------------------------------------------------------------
ALTER TABLE "appointments" DROP CONSTRAINT "appointments_customer_id_fkey";
ALTER TABLE "appointments" DROP CONSTRAINT "appointments_service_id_fkey";
ALTER TABLE "appointments" DROP CONSTRAINT "appointments_professional_id_fkey";
ALTER TABLE "waitlists" DROP CONSTRAINT "waitlists_customer_id_fkey";
ALTER TABLE "messages" DROP CONSTRAINT "messages_customer_id_fkey";

-- ---------------------------------------------------------------------------
-- businesses
-- ---------------------------------------------------------------------------
ALTER TABLE "businesses"
  ADD COLUMN "is_founder" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "plan" "PlanTier" NOT NULL DEFAULT 'SOLO';

ALTER TABLE "businesses" ALTER COLUMN "intake_questions" DROP DEFAULT;
ALTER TABLE "businesses" ALTER COLUMN "intake_questions" TYPE JSONB USING COALESCE(NULLIF("intake_questions", ''), '[]')::jsonb;
ALTER TABLE "businesses" ALTER COLUMN "intake_questions" SET DEFAULT '[]';

ALTER TABLE "businesses" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "businesses" ALTER COLUMN "status" TYPE "BusinessStatus"
  USING (CASE WHEN "status" = 'ACTIVE' THEN 'ACTIVE' ELSE 'SUSPENDED' END)::"BusinessStatus";
ALTER TABLE "businesses" ALTER COLUMN "status" SET DEFAULT 'ACTIVE';

-- Trial sem data de término = trial infinito. Corrige legado e proíbe no banco.
UPDATE "businesses" SET "trial_ends_at" = "created_at" + INTERVAL '7 days'
  WHERE "plan_status" = 'TRIAL' AND "trial_ends_at" IS NULL;
ALTER TABLE "businesses" ADD CONSTRAINT "businesses_trial_requires_end_chk"
  CHECK ("plan_status" <> 'TRIAL' OR "trial_ends_at" IS NOT NULL);

-- ---------------------------------------------------------------------------
-- business_whatsapp_configs: token passa a ser armazenado criptografado.
-- Valores legados em texto puro são descartados (devem ser recadastrados).
-- ---------------------------------------------------------------------------
ALTER TABLE "business_whatsapp_configs" RENAME COLUMN "system_user_token" TO "system_user_token_enc";
UPDATE "business_whatsapp_configs" SET "system_user_token_enc" = '' WHERE "system_user_token_enc" NOT LIKE 'v1:%';
UPDATE "business_whatsapp_configs" SET "is_active" = false WHERE "system_user_token_enc" = '';

-- ---------------------------------------------------------------------------
-- professionals
-- ---------------------------------------------------------------------------
ALTER TABLE "professionals" RENAME COLUMN "google_calendar_token" TO "google_calendar_token_enc";
UPDATE "professionals" SET "google_calendar_token_enc" = NULL WHERE "google_calendar_token_enc" NOT LIKE 'v1:%';

ALTER TABLE "professionals" ALTER COLUMN "working_hours" DROP DEFAULT;
ALTER TABLE "professionals" ALTER COLUMN "working_hours" TYPE JSONB USING "working_hours"::jsonb;
ALTER TABLE "professionals" ALTER COLUMN "working_hours" SET DEFAULT '{"1":{"active":true,"start":"09:00","end":"18:00","lunchStart":"12:00","lunchEnd":"13:00"},"2":{"active":true,"start":"09:00","end":"18:00","lunchStart":"12:00","lunchEnd":"13:00"},"3":{"active":true,"start":"09:00","end":"18:00","lunchStart":"12:00","lunchEnd":"13:00"},"4":{"active":true,"start":"09:00","end":"18:00","lunchStart":"12:00","lunchEnd":"13:00"},"5":{"active":true,"start":"09:00","end":"18:00","lunchStart":"12:00","lunchEnd":"13:00"},"6":{"active":false,"start":"09:00","end":"13:00","lunchStart":"","lunchEnd":""},"0":{"active":false,"start":"09:00","end":"13:00","lunchStart":"","lunchEnd":""}}';

-- ---------------------------------------------------------------------------
-- customers
-- ---------------------------------------------------------------------------
ALTER TABLE "customers" ALTER COLUMN "custom_fields" DROP DEFAULT;
ALTER TABLE "customers" ALTER COLUMN "custom_fields" TYPE JSONB USING COALESCE(NULLIF("custom_fields", ''), '{}')::jsonb;
ALTER TABLE "customers" ALTER COLUMN "custom_fields" SET DEFAULT '{}';

-- ---------------------------------------------------------------------------
-- appointments
-- ---------------------------------------------------------------------------
ALTER TABLE "appointments" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "appointments" ALTER COLUMN "status" TYPE "AppointmentStatus" USING "status"::"AppointmentStatus";
ALTER TABLE "appointments" ALTER COLUMN "status" SET DEFAULT 'AGENDADO';

ALTER TABLE "appointments" ADD CONSTRAINT "appointments_time_range_chk" CHECK ("end_time" > "start_time");

-- ---------------------------------------------------------------------------
-- messages
-- ---------------------------------------------------------------------------
ALTER TABLE "messages" ADD COLUMN "wa_message_id" TEXT;
ALTER TABLE "messages" ALTER COLUMN "direction" TYPE "MessageDirection" USING "direction"::"MessageDirection";

-- ---------------------------------------------------------------------------
-- Novas tabelas
-- ---------------------------------------------------------------------------
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "business_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'OWNER',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "sessions" (
    "id" TEXT NOT NULL,
    "business_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "token_hash" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "user_agent" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "subscriptions" (
    "id" TEXT NOT NULL,
    "business_id" TEXT NOT NULL,
    "asaas_customer_id" TEXT,
    "asaas_subscription_id" TEXT,
    "current_period_end" TIMESTAMP(3),
    "last_event_at" TIMESTAMP(3),
    "last_event_type" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "subscriptions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "webhook_events" (
    "id" TEXT NOT NULL,
    "provider" "WebhookProvider" NOT NULL,
    "external_id" TEXT NOT NULL,
    "event_type" TEXT NOT NULL,
    "business_id" TEXT,
    "payload" JSONB NOT NULL,
    "status" "WebhookStatus" NOT NULL DEFAULT 'RECEIVED',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "error" TEXT,
    "occurred_at" TIMESTAMP(3),
    "processed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "webhook_events_pkey" PRIMARY KEY ("id")
);

-- ---------------------------------------------------------------------------
-- Índices / unicidades
-- ---------------------------------------------------------------------------
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
CREATE INDEX "users_business_id_idx" ON "users"("business_id");
CREATE UNIQUE INDEX "users_id_business_id_key" ON "users"("id", "business_id");

CREATE UNIQUE INDEX "sessions_token_hash_key" ON "sessions"("token_hash");
CREATE INDEX "sessions_business_id_idx" ON "sessions"("business_id");
CREATE INDEX "sessions_user_id_business_id_idx" ON "sessions"("user_id", "business_id");
CREATE INDEX "sessions_expires_at_idx" ON "sessions"("expires_at");

CREATE UNIQUE INDEX "subscriptions_business_id_key" ON "subscriptions"("business_id");
CREATE UNIQUE INDEX "subscriptions_asaas_subscription_id_key" ON "subscriptions"("asaas_subscription_id");

CREATE INDEX "webhook_events_status_created_at_idx" ON "webhook_events"("status", "created_at");
CREATE INDEX "webhook_events_business_id_idx" ON "webhook_events"("business_id");
CREATE UNIQUE INDEX "webhook_events_provider_external_id_key" ON "webhook_events"("provider", "external_id");

CREATE INDEX "services_business_id_active_idx" ON "services"("business_id", "active");
CREATE UNIQUE INDEX "services_id_business_id_key" ON "services"("id", "business_id");

CREATE INDEX "professionals_business_id_active_idx" ON "professionals"("business_id", "active");
CREATE UNIQUE INDEX "professionals_id_business_id_key" ON "professionals"("id", "business_id");

CREATE UNIQUE INDEX "customers_id_business_id_key" ON "customers"("id", "business_id");

CREATE INDEX "appointments_business_id_start_time_idx" ON "appointments"("business_id", "start_time");
CREATE INDEX "appointments_professional_id_business_id_start_time_idx" ON "appointments"("professional_id", "business_id", "start_time");
CREATE INDEX "appointments_customer_id_business_id_idx" ON "appointments"("customer_id", "business_id");
CREATE INDEX "appointments_service_id_business_id_idx" ON "appointments"("service_id", "business_id");

CREATE INDEX "waitlists_business_id_notified_idx" ON "waitlists"("business_id", "notified");
CREATE INDEX "waitlists_customer_id_business_id_idx" ON "waitlists"("customer_id", "business_id");

CREATE INDEX "messages_business_id_customer_id_created_at_idx" ON "messages"("business_id", "customer_id", "created_at" DESC);
CREATE UNIQUE INDEX "messages_business_id_wa_message_id_key" ON "messages"("business_id", "wa_message_id");

-- ---------------------------------------------------------------------------
-- FKs (compostas entre tabelas do tenant)
-- Se esta etapa falhar, já existem registros cruzando tenants no banco:
-- eles precisam ser corrigidos antes (é exatamente o que estas FKs impedem).
-- ---------------------------------------------------------------------------
ALTER TABLE "users" ADD CONSTRAINT "users_business_id_fkey" FOREIGN KEY ("business_id") REFERENCES "businesses"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_business_id_fkey" FOREIGN KEY ("business_id") REFERENCES "businesses"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_business_id_fkey" FOREIGN KEY ("user_id", "business_id") REFERENCES "users"("id", "business_id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "subscriptions" ADD CONSTRAINT "subscriptions_business_id_fkey" FOREIGN KEY ("business_id") REFERENCES "businesses"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "webhook_events" ADD CONSTRAINT "webhook_events_business_id_fkey" FOREIGN KEY ("business_id") REFERENCES "businesses"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_customer_id_business_id_fkey" FOREIGN KEY ("customer_id", "business_id") REFERENCES "customers"("id", "business_id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_service_id_business_id_fkey" FOREIGN KEY ("service_id", "business_id") REFERENCES "services"("id", "business_id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_professional_id_business_id_fkey" FOREIGN KEY ("professional_id", "business_id") REFERENCES "professionals"("id", "business_id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "waitlists" ADD CONSTRAINT "waitlists_customer_id_business_id_fkey" FOREIGN KEY ("customer_id", "business_id") REFERENCES "customers"("id", "business_id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "messages" ADD CONSTRAINT "messages_customer_id_business_id_fkey" FOREIGN KEY ("customer_id", "business_id") REFERENCES "customers"("id", "business_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- ---------------------------------------------------------------------------
-- Tenant imutável: nenhum registro pode "mudar de dono".
-- Impede mover dados entre tenants mesmo via SQL/admin por engano.
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION "prevent_tenant_change"() RETURNS trigger AS $$
BEGIN
  IF NEW."business_id" IS DISTINCT FROM OLD."business_id" THEN
    RAISE EXCEPTION 'business_id is immutable on table % (tenant isolation)', TG_TABLE_NAME
      USING ERRCODE = 'check_violation';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "users_tenant_immutable" BEFORE UPDATE OF "business_id" ON "users" FOR EACH ROW EXECUTE FUNCTION "prevent_tenant_change"();
CREATE TRIGGER "sessions_tenant_immutable" BEFORE UPDATE OF "business_id" ON "sessions" FOR EACH ROW EXECUTE FUNCTION "prevent_tenant_change"();
CREATE TRIGGER "subscriptions_tenant_immutable" BEFORE UPDATE OF "business_id" ON "subscriptions" FOR EACH ROW EXECUTE FUNCTION "prevent_tenant_change"();
CREATE TRIGGER "business_whatsapp_configs_tenant_immutable" BEFORE UPDATE OF "business_id" ON "business_whatsapp_configs" FOR EACH ROW EXECUTE FUNCTION "prevent_tenant_change"();
CREATE TRIGGER "services_tenant_immutable" BEFORE UPDATE OF "business_id" ON "services" FOR EACH ROW EXECUTE FUNCTION "prevent_tenant_change"();
CREATE TRIGGER "professionals_tenant_immutable" BEFORE UPDATE OF "business_id" ON "professionals" FOR EACH ROW EXECUTE FUNCTION "prevent_tenant_change"();
CREATE TRIGGER "customers_tenant_immutable" BEFORE UPDATE OF "business_id" ON "customers" FOR EACH ROW EXECUTE FUNCTION "prevent_tenant_change"();
CREATE TRIGGER "appointments_tenant_immutable" BEFORE UPDATE OF "business_id" ON "appointments" FOR EACH ROW EXECUTE FUNCTION "prevent_tenant_change"();
CREATE TRIGGER "waitlists_tenant_immutable" BEFORE UPDATE OF "business_id" ON "waitlists" FOR EACH ROW EXECUTE FUNCTION "prevent_tenant_change"();
CREATE TRIGGER "messages_tenant_immutable" BEFORE UPDATE OF "business_id" ON "messages" FOR EACH ROW EXECUTE FUNCTION "prevent_tenant_change"();

-- ---------------------------------------------------------------------------
-- Anti double-booking: o mesmo profissional não pode ter dois agendamentos
-- ativos sobrepostos. Escopo naturalmente por tenant (profissional pertence a
-- um único tenant), então um tenant nunca bloqueia horários de outro.
-- ---------------------------------------------------------------------------
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_no_overlap_excl"
  EXCLUDE USING gist (
    "business_id" WITH =,
    "professional_id" WITH =,
    tsrange("start_time", "end_time", '[)') WITH &&
  ) WHERE ("status" NOT IN ('CANCELADO', 'REMARCADO'));
