import { connection, NextResponse } from "next/server";
import { getActiveOpportunities } from "@/data/opportunities";
import { fetchActiveOpportunitiesFromDb, getActiveDatabaseDriver } from "@/lib/db";

export async function GET() {
  await connection();
  const dbRows = await fetchActiveOpportunitiesFromDb();
  const opportunities = dbRows ?? getActiveOpportunities(Date.now());
  return NextResponse.json({
    ok: true,
    source: dbRows ? getActiveDatabaseDriver() : "structured-data",
    count: opportunities.length,
    opportunities,
  });
}
