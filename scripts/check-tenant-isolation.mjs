#!/usr/bin/env node
/**
 * Guarda estática de isolamento multi-tenant (roda no `npm run build`).
 *
 * Falha se:
 *  - algum arquivo fora da allowlist importar o client cru `@/lib/prisma`
 *    (dados de tenant devem ser acessados via `tenantDb()` / `requireTenant()`);
 *  - algum arquivo fora da allowlist usar SQL cru ($queryRaw/$executeRaw),
 *    que ignora o escopo de tenant;
 *  - algum arquivo ler o tenant de headers/cookies/params forjáveis
 *    (x-business-id, iterum_business_id).
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");

// Infraestrutura que opera ANTES de existir um tenant resolvido (ou entre tenants).
// Cada entrada aqui deve ser revisada com cuidado em code review.
const RAW_PRISMA_ALLOWLIST = [
  "src/lib/prisma.ts",
  "src/lib/tenant-db.ts", // constrói o client com escopo
  "src/lib/auth/session.ts", // resolve sessão -> tenant
  "src/app/api/auth/login/route.ts", // login por e-mail global
  "src/app/api/auth/signup/route.ts", // criação inicial de conta/trial
  "src/lib/billing/asaas-webhook.ts", // resolve tenant pela assinatura
  "src/lib/billing/asaas-checkout.ts", // cria assinatura Asaas vinculada ao tenant
  "src/lib/whatsapp/tenant.ts", // resolve tenant pelo phone_number_id
];

const RAW_SQL_ALLOWLIST = ["src/lib/billing/asaas-webhook.ts"];

const FORBIDDEN_TENANT_SOURCES = [/x-business-id/i, /iterum_business_id/];
const FORBIDDEN_SOURCES_ALLOWLIST = ["src/proxy.ts"]; // apenas para REMOVER o header

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx|js|jsx|mjs|cjs)$/.test(entry)) out.push(full);
  }
  return out;
}

const toPosix = (p) => p.split(sep).join("/");
const violations = [];

for (const file of walk(SRC)) {
  const rel = toPosix(relative(ROOT, file));
  const code = readFileSync(file, "utf8");

  const importsRawPrisma =
    /from\s+["'](@\/lib\/prisma|(\.\.?\/)+(lib\/)?prisma)["']/.test(code) ||
    /new\s+PrismaClient\s*\(/.test(code);
  if (importsRawPrisma && !RAW_PRISMA_ALLOWLIST.includes(rel)) {
    violations.push(`${rel}: importa o client Prisma cru. Use requireTenant()/tenantDb().`);
  }

  if (/\$(queryRaw|executeRaw)(Unsafe)?\b/.test(code) && !RAW_SQL_ALLOWLIST.includes(rel)) {
    violations.push(`${rel}: usa SQL cru ($queryRaw/$executeRaw), que ignora o escopo de tenant.`);
  }

  if (!FORBIDDEN_SOURCES_ALLOWLIST.includes(rel)) {
    for (const pattern of FORBIDDEN_TENANT_SOURCES) {
      if (pattern.test(code)) {
        violations.push(`${rel}: lê o tenant de uma fonte forjável (${pattern}). Use a sessão.`);
      }
    }
  }
}

if (violations.length > 0) {
  console.error("\n✖ Violações de isolamento multi-tenant:\n");
  for (const v of violations) console.error("  - " + v);
  console.error("");
  process.exit(1);
}
console.log("✔ Isolamento multi-tenant: nenhuma violação encontrada.");
