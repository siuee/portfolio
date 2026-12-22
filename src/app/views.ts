"use server";

// One atomic operation prevents double counts on fast refreshes and concurrent beats.
const script = `
  local now = tonumber(ARGV[1])
  if redis.call("SET", KEYS[3], "1", "NX", "EX", 86400) then
    redis.call("INCR", KEYS[1])
  else
    redis.call("EXPIRE", KEYS[3], 86400)
  end
  redis.call("ZREMRANGEBYSCORE", KEYS[2], "-inf", now - 45000)
  redis.call("ZADD", KEYS[2], now, ARGV[2])
  redis.call("EXPIRE", KEYS[2], 60)
  return {tonumber(redis.call("GET", KEYS[1])), redis.call("ZCARD", KEYS[2])}
`;

export async function recordVisit(id: string) {
  if (typeof id !== "string" || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id)) return null;
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const prefix = "{siuee-portfolio-" + (process.env.VERCEL_ENV || "local") + "}:";
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", script, 3, prefix + "total", prefix + "live",
        prefix + "session:" + id, Date.now(), id]),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const { result } = await response.json();
    if (!Array.isArray(result) || result.length !== 2 ||
        !result.every(n => Number.isSafeInteger(n) && n >= 0)) return null;
    return { total: result[0] as number, live: result[1] as number };
  } catch {
    return null;
  }
}
