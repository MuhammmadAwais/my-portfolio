import { NextResponse } from "next/server";
import { z } from "zod";
import { sendContactEmails } from "@/lib/email";
import {
  checkDistributedRateLimit,
  getClientIp,
  hashClientIp,
} from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
  subject: z.string().trim().max(160).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(3000, "Message exceeds 3,000 characters."),
  company: z.string().trim().max(120).optional(),
  website: z.string().max(200).optional().default(""), // anti-spam honeypot
  elapsedMs: z.number().optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: { code: "INVALID_JSON", message: "Invalid JSON payload." } },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message:
            parsed.error.issues[0]?.message ??
            "Please review your form inputs.",
        },
      },
      { status: 400 }
    );
  }

  const { name, email, subject, message, company, website, elapsedMs } =
    parsed.data;

  // Silent acceptance for bot honeypot traps
  if (website.trim().length > 0) {
    return NextResponse.json(
      {
        data: {
          id: "accepted",
          savedToDatabase: false,
          deliveryStatus: "pending",
          provider: "none",
        },
      },
      { status: 200 }
    );
  }

  if (typeof elapsedMs === "number" && elapsedMs < 1500) {
    return NextResponse.json(
      {
        error: {
          code: "SUBMISSION_TOO_FAST",
          message: "Please take a brief moment before submitting.",
        },
      },
      { status: 400 }
    );
  }

  const ipHash = hashClientIp(getClientIp(request));
  const rate = await checkDistributedRateLimit(`contact:${ipHash}`, 5, 3600);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: {
          code: "RATE_LIMITED",
          message:
            "Hourly message limit reached. Please email directly or try again shortly.",
        },
      },
      { status: 429 }
    );
  }

  const emailResult = await sendContactEmails({
    name,
    email,
    subject,
    message,
    company,
  });

  let savedToDatabase = false;
  let recordId = crypto.randomUUID();

  const admin = createSupabaseAdminClient();
  if (admin) {
    const { data, error } = await admin
      .from("contact_messages")
      .insert({
        name,
        email,
        subject,
        message,
        company: company || null,
        ip_hash: ipHash,
        email_delivery_status: emailResult.status,
      })
      .select("id")
      .single();

    if (!error && data?.id) {
      savedToDatabase = true;
      recordId = String(data.id);
    }
  }

  return NextResponse.json(
    {
      data: {
        id: recordId,
        savedToDatabase,
        deliveryStatus: emailResult.status,
        provider: emailResult.provider,
      },
    },
    { status: 201 }
  );
}
