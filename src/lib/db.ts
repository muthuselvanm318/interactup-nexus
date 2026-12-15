import type { OpportunityItem } from "@/types/interactup";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";

export type DatabaseDriver = "mysql" | "supabase" | "unconfigured";

export interface EnquiryInsertInput {
  enquiry_type: "general" | "college" | "corporate";
  category: string;
  full_name: string;
  email: string;
  phone: string | null;
  organization_name: string | null;
  subject: string;
  message: string;
  metadata: Record<string, unknown>;
}

export interface StartupIdeaInsertInput {
  founder_name: string;
  email: string;
  startup_idea: string;
  problem_solved: string;
  industry: string;
  skills_required: string;
  collaboration_requirements: string;
}

export type DbMutationResult =
  | { ok: true; driver: Exclude<DatabaseDriver, "unconfigured"> }
  | { ok: false; configured: false }
  | { ok: false; configured: true; driver: Exclude<DatabaseDriver, "unconfigured">; error: string };

declare global {
  var __interactupMysqlPool: Pool | undefined;
}

function getMysqlConnectionString(): string | undefined {
  if (process.env.MYSQL_URL) return process.env.MYSQL_URL;
  if (process.env.DATABASE_URL?.startsWith("mysql://")) return process.env.DATABASE_URL;
  return undefined;
}

export function isMysqlConfigured(): boolean {
  if (getMysqlConnectionString()) return true;
  return Boolean(
    process.env.MYSQL_HOST && process.env.MYSQL_USER && process.env.MYSQL_DATABASE
  );
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
}

export function getActiveDatabaseDriver(): DatabaseDriver {
  if (isMysqlConfigured()) return "mysql";
  if (isSupabaseConfigured()) return "supabase";
  return "unconfigured";
}

function getMysqlPool(): Pool | null {
  if (!isMysqlConfigured()) return null;
  if (globalThis.__interactupMysqlPool) return globalThis.__interactupMysqlPool;

  const connUrl = getMysqlConnectionString();
  const sslEnabled = process.env.MYSQL_SSL === "true";

  const pool = connUrl
    ? mysql.createPool({
        uri: connUrl,
        waitForConnections: true,
        connectionLimit: 5,
        ssl: sslEnabled ? { rejectUnauthorized: false } : undefined,
      })
    : mysql.createPool({
        host: process.env.MYSQL_HOST,
        port: Number(process.env.MYSQL_PORT || "3306"),
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASSWORD || "",
        database: process.env.MYSQL_DATABASE,
        waitForConnections: true,
        connectionLimit: 5,
        ssl: sslEnabled ? { rejectUnauthorized: false } : undefined,
      });

  globalThis.__interactupMysqlPool = pool;
  return pool;
}

function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function insertEnquiry(record: EnquiryInsertInput): Promise<DbMutationResult> {
  const driver = getActiveDatabaseDriver();

  if (driver === "mysql") {
    const pool = getMysqlPool();
    if (!pool) return { ok: false, configured: false };
    try {
      await pool.execute(
        `INSERT INTO enquiries
          (enquiry_type, category, full_name, email, phone, organization_name, subject, message, metadata)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          record.enquiry_type,
          record.category,
          record.full_name,
          record.email,
          record.phone,
          record.organization_name,
          record.subject,
          record.message,
          JSON.stringify(record.metadata),
        ]
      );
      return { ok: true, driver: "mysql" };
    } catch (err) {
      return {
        ok: false,
        configured: true,
        driver: "mysql",
        error: err instanceof Error ? err.message : "MySQL insert failed.",
      };
    }
  }

  if (driver === "supabase") {
    const supabase = getSupabaseClient();
    if (!supabase) return { ok: false, configured: false };
    const { error } = await supabase.from("enquiries").insert(record);
    if (error) {
      return { ok: false, configured: true, driver: "supabase", error: error.message };
    }
    return { ok: true, driver: "supabase" };
  }

  return { ok: false, configured: false };
}

export async function insertStartupIdea(
  record: StartupIdeaInsertInput
): Promise<DbMutationResult> {
  const driver = getActiveDatabaseDriver();

  if (driver === "mysql") {
    const pool = getMysqlPool();
    if (!pool) return { ok: false, configured: false };
    try {
      await pool.execute(
        `INSERT INTO startup_ideas
          (founder_name, email, startup_idea, problem_solved, industry, skills_required, collaboration_requirements)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          record.founder_name,
          record.email,
          record.startup_idea,
          record.problem_solved,
          record.industry,
          record.skills_required,
          record.collaboration_requirements,
        ]
      );
      return { ok: true, driver: "mysql" };
    } catch (err) {
      return {
        ok: false,
        configured: true,
        driver: "mysql",
        error: err instanceof Error ? err.message : "MySQL insert failed.",
      };
    }
  }

  if (driver === "supabase") {
    const supabase = getSupabaseClient();
    if (!supabase) return { ok: false, configured: false };
    const { error } = await supabase.from("startup_ideas").insert(record);
    if (error) {
      return { ok: false, configured: true, driver: "supabase", error: error.message };
    }
    return { ok: true, driver: "supabase" };
  }

  return { ok: false, configured: false };
}

export async function checkDatabaseHealth(): Promise<{
  driver: DatabaseDriver;
  configured: boolean;
  connected: boolean;
  aiConfigured: boolean;
}> {
  const driver = getActiveDatabaseDriver();
  const aiConfigured = Boolean(process.env.OPENAI_API_KEY);

  if (driver === "mysql") {
    const pool = getMysqlPool();
    if (!pool) return { driver: "unconfigured", configured: false, connected: false, aiConfigured };
    try {
      await pool.query<RowDataPacket[]>("SELECT 1 AS ok");
      return { driver: "mysql", configured: true, connected: true, aiConfigured };
    } catch {
      return { driver: "mysql", configured: true, connected: false, aiConfigured };
    }
  }

  if (driver === "supabase") {
    const supabase = getSupabaseClient();
    if (!supabase) return { driver: "unconfigured", configured: false, connected: false, aiConfigured };
    try {
      const { error } = await supabase.from("enquiries").select("id").limit(1);
      return { driver: "supabase", configured: true, connected: !error, aiConfigured };
    } catch {
      return { driver: "supabase", configured: true, connected: false, aiConfigured };
    }
  }

  return { driver: "unconfigured", configured: false, connected: false, aiConfigured };
}

export async function fetchActiveOpportunitiesFromDb(): Promise<OpportunityItem[] | null> {
  const driver = getActiveDatabaseDriver();

  if (driver === "mysql") {
    const pool = getMysqlPool();
    if (!pool) return null;
    try {
      const [rows] = await pool.query<RowDataPacket[]>(
        `SELECT id, title, category, description, eligibility, deadline,
                expires_at AS expiresAt, status, data_status AS dataStatus,
                location, apply_url AS applyUrl, apply_label AS applyLabel
         FROM opportunities
         WHERE expires_at >= NOW()
         ORDER BY expires_at ASC`
      );
      if (!rows || rows.length === 0) return null;
      return rows.map((r) => ({
        id: String(r.id),
        title: String(r.title),
        category: r.category as OpportunityItem["category"],
        description: String(r.description),
        eligibility: String(r.eligibility),
        deadline: String(r.deadline),
        expiresAt: new Date(r.expiresAt).toISOString(),
        status: r.status as OpportunityItem["status"],
        dataStatus: r.dataStatus as OpportunityItem["dataStatus"],
        location: String(r.location),
        applyUrl: String(r.applyUrl),
        applyLabel: String(r.applyLabel),
      }));
    } catch {
      return null;
    }
  }

  if (driver === "supabase") {
    const supabase = getSupabaseClient();
    if (!supabase) return null;
    try {
      const { data, error } = await supabase
        .from("opportunities")
        .select(
          "id, title, category, description, eligibility, deadline, expires_at, status, data_status, location, apply_url, apply_label"
        )
        .gte("expires_at", new Date().toISOString())
        .order("expires_at", { ascending: true });
      if (error || !data || data.length === 0) return null;
      return data.map((r) => ({
        id: String(r.id),
        title: String(r.title),
        category: r.category as OpportunityItem["category"],
        description: String(r.description),
        eligibility: String(r.eligibility),
        deadline: String(r.deadline),
        expiresAt: String(r.expires_at),
        status: r.status as OpportunityItem["status"],
        dataStatus: r.data_status as OpportunityItem["dataStatus"],
        location: String(r.location),
        applyUrl: String(r.apply_url),
        applyLabel: String(r.apply_label),
      }));
    } catch {
      return null;
    }
  }

  return null;
}
