import { NextResponse } from "next/server";
import { getServerEnv } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

/**
 * 3-day keep-alive cron endpoint ensuring Supabase Free Tier never auto-pauses
 * from inactivity. Guarded with `CRON_SECRET` when configured on Vercel.
 */
export async function GET(request: Request) {
  const { cronSecret } = getServerEnv();
  if (cronSecret) {
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        { error: { code: "UNAUTHORIZED", message: "Invalid cron secret." } },
        { status: 401 }
      );
    }
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({
      data: {
        status: "skipped",
        reason: "Supabase service credentials not configured.",
        checkedAt: new Date().toISOString(),
      },
    });
  }

  const { data, error } = await admin
    .from("project_metrics")
    .select("project_slug")
    .limit(1);

  if (error) {
    return NextResponse.json(
      {
        error: {
          code: "DB_ERROR",
          message: error.message,
        },
      },
      { status: 500 }
    );
  }

  return NextResponse.json({
    data: {
      status: "ok",
      rowsSampled: data?.length ?? 0,
      checkedAt: new Date().toISOString(),
    },
  });
}
