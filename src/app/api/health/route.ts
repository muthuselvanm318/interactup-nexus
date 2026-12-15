import { connection, NextResponse } from "next/server";
import { checkDatabaseHealth } from "@/lib/db";

export async function GET() {
  await connection();
  const status = await checkDatabaseHealth();
  return NextResponse.json(
    {
      ok: true,
      service: "interactup-nexus",
      database: {
        driver: status.driver,
        configured: status.configured,
        connected: status.connected,
      },
      ai: {
        openaiConfigured: status.aiConfigured,
        fallbackAvailable: true,
      },
    },
    { status: 200 }
  );
}
