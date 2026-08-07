import { and, desc, eq, gte, sql } from "drizzle-orm";
import { getDb } from "../../db";
import { pageViews } from "../../db/schema";

export const HOME_PATH = "/";
export const DEBOUNCE_MS = 30 * 60 * 1000;
export const ADMIN_PASSWORD = "qiu";

let ensuredTable = false;

export function clientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded;

  return "unknown";
}

export async function ensurePageViewsTable() {
  if (ensuredTable) return;

  const db = getDb();
  await db.run(sql`
    CREATE TABLE IF NOT EXISTS page_views (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ip TEXT NOT NULL,
      path TEXT NOT NULL DEFAULT '/',
      user_agent TEXT,
      country TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await db.run(sql`
    CREATE INDEX IF NOT EXISTS page_views_ip_path_created_at_idx
    ON page_views (ip, path, created_at)
  `);
  ensuredTable = true;
}

function isoMinutesAgo(ms: number): string {
  return new Date(Date.now() - ms).toISOString();
}

export async function recordHomeView(request: Request) {
  await ensurePageViewsTable();
  const db = getDb();
  const ip = clientIp(request);
  const since = isoMinutesAgo(DEBOUNCE_MS);

  const recent = await db
    .select({ id: pageViews.id })
    .from(pageViews)
    .where(
      and(
        eq(pageViews.ip, ip),
        eq(pageViews.path, HOME_PATH),
        gte(pageViews.createdAt, since),
      ),
    )
    .limit(1);

  if (recent.length > 0) {
    return { recorded: false as const, reason: "debounced" as const, ip };
  }

  const userAgent = request.headers.get("user-agent");
  const country = request.headers.get("cf-ipcountry");

  await db.insert(pageViews).values({
    ip,
    path: HOME_PATH,
    userAgent,
    country,
    createdAt: new Date().toISOString(),
  });

  return { recorded: true as const, ip };
}

export async function getViewStats() {
  await ensurePageViewsTable();
  const db = getDb();

  const [totals] = await db
    .select({
      totalViews: sql<number>`count(*)`,
      uniqueIps: sql<number>`count(distinct ${pageViews.ip})`,
    })
    .from(pageViews)
    .where(eq(pageViews.path, HOME_PATH));

  const byIp = await db
    .select({
      ip: pageViews.ip,
      country: sql<string | null>`max(${pageViews.country})`,
      views: sql<number>`count(*)`,
      lastSeen: sql<string>`max(${pageViews.createdAt})`,
    })
    .from(pageViews)
    .where(eq(pageViews.path, HOME_PATH))
    .groupBy(pageViews.ip)
    .orderBy(desc(sql`count(*)`), desc(sql`max(${pageViews.createdAt})`))
    .limit(100);

  const recent = await db
    .select({
      id: pageViews.id,
      ip: pageViews.ip,
      country: pageViews.country,
      userAgent: pageViews.userAgent,
      createdAt: pageViews.createdAt,
    })
    .from(pageViews)
    .where(eq(pageViews.path, HOME_PATH))
    .orderBy(desc(pageViews.createdAt), desc(pageViews.id))
    .limit(50);

  return {
    totalViews: Number(totals?.totalViews ?? 0),
    uniqueIps: Number(totals?.uniqueIps ?? 0),
    byIp: byIp.map((row) => ({
      ...row,
      views: Number(row.views),
    })),
    recent,
  };
}

export function isAdminPassword(password: string | null | undefined): boolean {
  return (password ?? "").trim() === ADMIN_PASSWORD;
}
