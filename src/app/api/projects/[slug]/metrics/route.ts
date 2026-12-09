import { NextResponse } from "next/server";
import { z } from "zod";
import { getProjectBySlug } from "@/config/portfolio-data";
import {
  checkDistributedRateLimit,
  getClientIp,
  hashClientIp,
} from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const metricsActionSchema = z.object({
  action: z.enum(["view", "like"]),
});

const localMetricsFallback = new Map<
  string,
  { viewsCount: number; likesCount: number }
>();

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  if (!getProjectBySlug(slug)) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Project not found." } },
      { status: 404 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (admin) {
    const { data, error } = await admin
      .from("project_metrics")
      .select("views_count, likes_count")
      .eq("project_slug", slug)
      .maybeSingle();

    if (!error && data) {
      return NextResponse.json({
        data: {
          slug,
          viewsCount: Number(data.views_count ?? 0),
          likesCount: Number(data.likes_count ?? 0),
          source: "supabase",
        },
      });
    }
  }

  const current = localMetricsFallback.get(slug) ?? {
    viewsCount: 0,
    likesCount: 0,
  };

  return NextResponse.json({
    data: {
      slug,
      viewsCount: current.viewsCount,
      likesCount: current.likesCount,
      source: "local",
    },
  });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  if (!getProjectBySlug(slug)) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Project not found." } },
      { status: 404 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: { code: "INVALID_JSON", message: "Invalid JSON payload." } },
      { status: 400 }
    );
  }

  const parsed = metricsActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid action." } },
      { status: 400 }
    );
  }

  const ipHash = hashClientIp(getClientIp(request));
  const rate = await checkDistributedRateLimit(
    `metric:${parsed.data.action}:${slug}:${ipHash}`,
    30,
    3600
  );
  if (!rate.allowed) {
    return NextResponse.json(
      { error: { code: "RATE_LIMITED", message: "Too many requests." } },
      { status: 429 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (admin) {
    const { data, error } = await admin.rpc("increment_project_metric", {
      p_slug: slug,
      p_field: parsed.data.action,
    });

    if (!error && Array.isArray(data) && data.length > 0) {
      const row = data[0] as {
        views_count?: number;
        likes_count?: number;
      };
      return NextResponse.json({
        data: {
          slug,
          viewsCount: Number(row.views_count ?? 0),
          likesCount: Number(row.likes_count ?? 0),
          source: "supabase",
        },
      });
    }
  }

  const prev = localMetricsFallback.get(slug) ?? {
    viewsCount: 0,
    likesCount: 0,
  };
  const updated = {
    viewsCount: prev.viewsCount + (parsed.data.action === "view" ? 1 : 0),
    likesCount: prev.likesCount + (parsed.data.action === "like" ? 1 : 0),
  };
  localMetricsFallback.set(slug, updated);

  return NextResponse.json({
    data: {
      slug,
      viewsCount: updated.viewsCount,
      likesCount: updated.likesCount,
      source: "local",
    },
  });
}
