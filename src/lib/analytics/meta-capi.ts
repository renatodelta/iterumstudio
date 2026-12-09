import { createHash } from "node:crypto";

export type MetaEventName =
  | "PageView"
  | "ViewContent"
  | "Lead"
  | "CompleteRegistration"
  | "StartTrial"
  | "InitiateCheckout"
  | "Purchase";

export interface MetaCapiParams {
  eventName: MetaEventName;
  eventId: string;
  eventSourceUrl?: string;
  clientIp?: string | null;
  userAgent?: string | null;
  email?: string | null;
  phone?: string | null;
  customData?: Record<string, unknown>;
}

function sha256Normalized(value: string): string {
  return createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  return digits.startsWith("55") ? digits : `55${digits}`;
}

/**
 * Envia evento para a Meta Conversions API (server-side) com deduplicação via `event_id`.
 * Opera em modo no-op silencioso se `NEXT_PUBLIC_META_PIXEL_ID` ou `META_CAPI_ACCESS_TOKEN`
 * ainda não estiverem configurados.
 */
export async function sendMetaCapiEvent(params: MetaCapiParams): Promise<{ sent: boolean; reason?: string }> {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();

  if (!pixelId || !accessToken) {
    return { sent: false, reason: "meta_capi_not_configured" };
  }

  const userData: Record<string, unknown> = {};
  if (params.email) userData.em = [sha256Normalized(params.email)];
  if (params.phone) {
    const normPhone = normalizePhone(params.phone);
    if (normPhone) userData.ph = [sha256Normalized(normPhone)];
  }
  if (params.clientIp && params.clientIp !== "unknown") {
    userData.client_ip_address = params.clientIp;
  }
  if (params.userAgent) {
    userData.client_user_agent = params.userAgent;
  }

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: params.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: params.eventId,
        action_source: "website",
        ...(params.eventSourceUrl ? { event_source_url: params.eventSourceUrl } : {}),
        user_data: userData,
        ...(params.customData ? { custom_data: params.customData } : {}),
      },
    ],
  };

  const testCode = process.env.META_CAPI_TEST_EVENT_CODE?.trim();
  if (testCode) {
    payload.test_event_code = testCode;
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(
        accessToken
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        cache: "no-store",
      }
    );
    if (!res.ok) {
      return { sent: false, reason: `http_${res.status}` };
    }
    return { sent: true };
  } catch {
    return { sent: false, reason: "network_error" };
  }
}
