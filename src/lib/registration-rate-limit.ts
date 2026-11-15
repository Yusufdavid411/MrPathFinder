import "server-only";
import { createHash } from "node:crypto";

const script = `
  local global = redis.call('INCR', KEYS[1])
  if global == 1 then redis.call('EXPIRE', KEYS[1], 3600) end
  local client = redis.call('INCR', KEYS[2])
  if client == 1 then redis.call('EXPIRE', KEYS[2], 600) end
  if global > 300 or client > 10 then return 0 end
  return 1
`;

export async function registrationAllowed(request: Request, category: "registration" | "review" = "registration") {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) throw new Error("Rate limiter is not configured");
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ?? "unknown";
  const client = createHash("sha256").update(ip).digest("hex");
  const response = await fetch(url.replace(/\/$/, ""), {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(["EVAL", script, 2, `mpf:${category}:limit:global`, `mpf:${category}:limit:ip:${client}`]),
    cache: "no-store"
  });
  const result = await response.json();
  if (!response.ok || result.error || typeof result.result !== "number") throw new Error("Rate limiter unavailable");
  return result.result === 1;
}
