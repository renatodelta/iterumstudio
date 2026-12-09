ALTER TABLE "users"
  ADD COLUMN "accepted_terms_at" TIMESTAMP(3),
  ADD COLUMN "terms_version" TEXT;
