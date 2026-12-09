import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  buildOfflinePortfolioAnswer,
  buildPortfolioSystemPrompt,
} from "@/lib/ai/portfolio-context";
import {
  checkDistributedRateLimit,
  getClientIp,
  hashClientIp,
} from "@/lib/rate-limit";

const askSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(2, "Please ask a question (at least 2 characters).")
    .max(500, "Question must be 500 characters or fewer."),
});

function createTextStream(text: string, modeHeader: string): Response {
  const encoder = new TextEncoder();
  const tokens = text.split(/(\s+)/);

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      for (const token of tokens) {
        if (!token) continue;
        controller.enqueue(encoder.encode(token));
        await new Promise((resolve) => setTimeout(resolve, 14));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-AI-Mode": modeHeader,
    },
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: { code: "INVALID_JSON", message: "Invalid request payload." } },
      { status: 400 }
    );
  }

  const parsed = askSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message:
            parsed.error.issues[0]?.message ?? "Please enter a valid question.",
        },
      },
      { status: 400 }
    );
  }

  const ipHash = hashClientIp(getClientIp(request));
  const rate = await checkDistributedRateLimit(`ai:${ipHash}`, 15, 3600);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: {
          code: "RATE_LIMITED",
          message: "Rate limit reached. Please wait a bit and try again.",
        },
      },
      { status: 429 }
    );
  }

  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();
  if (!apiKey) {
    return createTextStream(
      buildOfflinePortfolioAnswer(parsed.data.prompt),
      "offline-grounded"
    );
  }

  try {
    const result = streamText({
      model: google("gemini-2.5-flash"),
      system: buildPortfolioSystemPrompt(),
      prompt: parsed.data.prompt,
      maxOutputTokens: 380,
    });

    return result.toTextStreamResponse({
      headers: {
        "Cache-Control": "no-store",
        "X-AI-Mode": "gemini-live",
      },
    });
  } catch {
    return createTextStream(
      buildOfflinePortfolioAnswer(parsed.data.prompt),
      "fallback"
    );
  }
}
