import { requireApiRole } from "@/lib/server/next-session";
import { isValidDeviceId, issueOfflineGrant, verifyLease } from "@/lib/server/offline-keys";
import { checkRateLimit, clientKeyFromRequest } from "@/lib/server/rate-limit";

const NO_STORE = { "Cache-Control": "no-store, private", "X-Content-Type-Options": "nosniff" };

/**
 * POST { deviceId, lease? }
 *  - without lease: issues the device key-derivation secret + a fresh 30-day lease
 *  - with lease:    reports whether that lease is still valid for this user
 */
export async function POST(req: Request): Promise<Response> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) return Response.json({ error: auth.error }, { status: auth.status, headers: NO_STORE });

  const rl = checkRateLimit(clientKeyFromRequest(req, `offline-grant:${auth.session.userId}`), 20, 60_000);
  if (!rl.allowed) {
    return Response.json(
      { error: "Too many requests." },
      { status: 429, headers: { ...NO_STORE, "Retry-After": String(rl.retryAfterSec) } },
    );
  }

  let body: { deviceId?: unknown; lease?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400, headers: NO_STORE });
  }
  if (!isValidDeviceId(body.deviceId)) {
    return Response.json({ error: "deviceId must be 32 lowercase hex characters." }, { status: 400, headers: NO_STORE });
  }
  if (typeof body.lease === "string") {
    return Response.json({ valid: verifyLease(body.lease, auth.session.userId) }, { headers: NO_STORE });
  }
  return Response.json(issueOfflineGrant(auth.session.userId, body.deviceId), { headers: NO_STORE });
}
