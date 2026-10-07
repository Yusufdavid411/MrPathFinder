type RedisCommand = Array<string | number>;

type RedisResult<T = unknown> = {
  result?: T;
  error?: string;
};

export type AnalyticsPeriod = {
  label: string;
  views: number;
  visitors: number;
};

export type AnalyticsSummary = {
  configured: boolean;
  generatedAt: string;
  totals: {
    today: AnalyticsPeriod;
    week: AnalyticsPeriod;
    month: AnalyticsPeriod;
    year: AnalyticsPeriod;
  };
  daily: AnalyticsPeriod[];
  monthly: AnalyticsPeriod[];
  topPaths: Array<{ path: string; views: number }>;
};

const PREFIX = "mpf:analytics";
const TIME_ZONE = "Africa/Lagos";

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    return null;
  }

  return {
    url: url.replace(/\/$/, ""),
    token
  };
}

export function isAnalyticsConfigured() {
  return Boolean(getRedisConfig());
}

function toNumber(value: unknown) {
  const numeric = Number(value ?? 0);
  return Number.isFinite(numeric) ? numeric : 0;
}

async function redisPipeline<T = unknown>(commands: RedisCommand[]): Promise<Array<RedisResult<T>>> {
  const config = getRedisConfig();

  if (!config) {
    return [];
  }

  const response = await fetch(`${config.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(commands),
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`Redis request failed with ${response.status}`);
  }

  return response.json();
}

function lagosDateParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);

  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "01";

  return {
    year: Number(part("year")),
    month: Number(part("month")),
    day: Number(part("day"))
  };
}

function dateKey(date: Date) {
  const { year, month, day } = lagosDateParts(date);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function monthKey(date: Date) {
  const { year, month } = lagosDateParts(date);
  return `${year}-${String(month).padStart(2, "0")}`;
}

function yearKey(date: Date) {
  return String(lagosDateParts(date).year);
}

function isoWeekKey(date: Date) {
  const { year, month, day } = lagosDateParts(date);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  const weekday = utcDate.getUTCDay() || 7;
  utcDate.setUTCDate(utcDate.getUTCDate() + 4 - weekday);
  const weekYear = utcDate.getUTCFullYear();
  const yearStart = new Date(Date.UTC(weekYear, 0, 1));
  const week = Math.ceil(((utcDate.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);

  return `${weekYear}-W${String(week).padStart(2, "0")}`;
}

function addDays(date: Date, amount: number) {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + amount);
  return next;
}

function addMonths(date: Date, amount: number) {
  const { year, month } = lagosDateParts(date);
  return new Date(Date.UTC(year, month - 1 + amount, 1));
}

function periodKeys(date = new Date()) {
  return {
    day: dateKey(date),
    week: isoWeekKey(date),
    month: monthKey(date),
    year: yearKey(date)
  };
}

function viewKey(scope: "day" | "week" | "month" | "year", key: string) {
  return `${PREFIX}:views:${scope}:${key}`;
}

function visitorKey(scope: "day" | "week" | "month" | "year", key: string) {
  return `${PREFIX}:visitors:${scope}:${key}`;
}

function sanitizePath(path: string) {
  if (!path.startsWith("/")) {
    return "/";
  }

  return path.split("?")[0].slice(0, 160) || "/";
}

function isLikelyBot(userAgent: string) {
  return /bot|crawl|spider|slurp|lighthouse|pagespeed|vercel|uptime|monitor/i.test(userAgent);
}

export async function trackVisit({
  visitorId,
  path,
  userAgent
}: {
  visitorId: string;
  path: string;
  userAgent: string;
}) {
  if (!isAnalyticsConfigured() || isLikelyBot(userAgent)) {
    return { configured: isAnalyticsConfigured(), tracked: false };
  }

  const cleanPath = sanitizePath(path);
  const keys = periodKeys();
  const commands: RedisCommand[] = [
    ["INCR", viewKey("day", keys.day)],
    ["INCR", viewKey("week", keys.week)],
    ["INCR", viewKey("month", keys.month)],
    ["INCR", viewKey("year", keys.year)],
    ["SADD", visitorKey("day", keys.day), visitorId],
    ["SADD", visitorKey("week", keys.week), visitorId],
    ["SADD", visitorKey("month", keys.month), visitorId],
    ["SADD", visitorKey("year", keys.year), visitorId],
    ["ZINCRBY", `${PREFIX}:paths`, 1, cleanPath],
    ["SET", `${PREFIX}:last_seen`, new Date().toISOString()]
  ];

  for (const key of [
    viewKey("day", keys.day),
    visitorKey("day", keys.day),
    viewKey("week", keys.week),
    visitorKey("week", keys.week)
  ]) {
    commands.push(["EXPIRE", key, 60 * 60 * 24 * 450]);
  }

  for (const key of [viewKey("month", keys.month), visitorKey("month", keys.month)]) {
    commands.push(["EXPIRE", key, 60 * 60 * 24 * 820]);
  }

  await redisPipeline(commands);

  return { configured: true, tracked: true };
}

function emptySummary(): AnalyticsSummary {
  return {
    configured: false,
    generatedAt: new Date().toISOString(),
    totals: {
      today: { label: "Today", views: 0, visitors: 0 },
      week: { label: "This week", views: 0, visitors: 0 },
      month: { label: "This month", views: 0, visitors: 0 },
      year: { label: "This year", views: 0, visitors: 0 }
    },
    daily: [],
    monthly: [],
    topPaths: []
  };
}

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  if (!isAnalyticsConfigured()) {
    return emptySummary();
  }

  const now = new Date();
  const current = periodKeys(now);
  const dailyKeys = Array.from({ length: 14 }, (_, index) => dateKey(addDays(now, index - 13)));
  const monthlyKeys = Array.from({ length: 12 }, (_, index) => monthKey(addMonths(now, index - 11)));

  const commands: RedisCommand[] = [
    ["GET", viewKey("day", current.day)],
    ["SCARD", visitorKey("day", current.day)],
    ["GET", viewKey("week", current.week)],
    ["SCARD", visitorKey("week", current.week)],
    ["GET", viewKey("month", current.month)],
    ["SCARD", visitorKey("month", current.month)],
    ["GET", viewKey("year", current.year)],
    ["SCARD", visitorKey("year", current.year)]
  ];

  for (const key of dailyKeys) {
    commands.push(["GET", viewKey("day", key)], ["SCARD", visitorKey("day", key)]);
  }

  for (const key of monthlyKeys) {
    commands.push(["GET", viewKey("month", key)], ["SCARD", visitorKey("month", key)]);
  }

  commands.push(["ZREVRANGE", `${PREFIX}:paths`, 0, 5, "WITHSCORES"]);

  const results = await redisPipeline(commands);
  const at = (index: number) => results[index]?.result;

  let cursor = 8;
  const daily = dailyKeys.map((key) => {
    const item = {
      label: key.slice(5),
      views: toNumber(at(cursor)),
      visitors: toNumber(at(cursor + 1))
    };
    cursor += 2;
    return item;
  });

  const monthly = monthlyKeys.map((key) => {
    const item = {
      label: key,
      views: toNumber(at(cursor)),
      visitors: toNumber(at(cursor + 1))
    };
    cursor += 2;
    return item;
  });

  const pathResults = Array.isArray(at(cursor)) ? (at(cursor) as string[]) : [];
  const topPaths: Array<{ path: string; views: number }> = [];

  for (let index = 0; index < pathResults.length; index += 2) {
    topPaths.push({
      path: pathResults[index],
      views: toNumber(pathResults[index + 1])
    });
  }

  return {
    configured: true,
    generatedAt: new Date().toISOString(),
    totals: {
      today: { label: "Today", views: toNumber(at(0)), visitors: toNumber(at(1)) },
      week: { label: "This week", views: toNumber(at(2)), visitors: toNumber(at(3)) },
      month: { label: "This month", views: toNumber(at(4)), visitors: toNumber(at(5)) },
      year: { label: "This year", views: toNumber(at(6)), visitors: toNumber(at(7)) }
    },
    daily,
    monthly,
    topPaths
  };
}
