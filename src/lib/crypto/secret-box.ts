import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

/**
 * Criptografia de segredos por tenant (tokens WhatsApp / Google Calendar).
 *
 * AES-256-GCM com AAD = businessId: um valor cifrado copiado para a linha de
 * outro tenant NÃO decifra (falha de autenticação), então tokens nunca podem
 * ser reaproveitados entre assinantes, nem por erro de código/SQL.
 *
 * ENCRYPTION_KEY: 32 bytes em base64 (gere com
 *   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))").
 * Formato armazenado: v1:<iv b64url>:<tag b64url>:<ciphertext b64url>
 */

const VERSION = "v1";

function getKey(): Buffer {
  const raw = process.env.ENCRYPTION_KEY;
  if (!raw) throw new Error("ENCRYPTION_KEY não configurada.");
  const key = Buffer.from(raw, "base64");
  if (key.length !== 32) throw new Error("ENCRYPTION_KEY deve ter 32 bytes (base64).");
  return key;
}

function aad(businessId: string): Buffer {
  if (!businessId) throw new Error("businessId obrigatório para criptografia por tenant.");
  return Buffer.from(`iterum:tenant:${businessId}`, "utf8");
}

export function encryptSecret(plaintext: string, businessId: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getKey(), iv);
  cipher.setAAD(aad(businessId));
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [VERSION, iv.toString("base64url"), tag.toString("base64url"), ciphertext.toString("base64url")].join(":");
}

export function decryptSecret(stored: string, businessId: string): string {
  const [version, ivB64, tagB64, dataB64] = stored.split(":");
  if (version !== VERSION || !ivB64 || !tagB64 || dataB64 === undefined) {
    throw new Error("Segredo em formato inválido.");
  }
  const decipher = createDecipheriv("aes-256-gcm", getKey(), Buffer.from(ivB64, "base64url"));
  decipher.setAAD(aad(businessId));
  decipher.setAuthTag(Buffer.from(tagB64, "base64url"));
  return Buffer.concat([decipher.update(Buffer.from(dataB64, "base64url")), decipher.final()]).toString("utf8");
}
