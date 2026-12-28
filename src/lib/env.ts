function readTrimmed(value: string | undefined): string {
  return value?.trim() ?? "";
}

/**
 * Public client-safe configuration derived from `NEXT_PUBLIC_*` env vars
 * with graceful local defaults.
 */
export function getPublicEnv() {
  return {
    siteUrl:
      readTrimmed(process.env.NEXT_PUBLIC_SITE_URL) ||
      "https://awais-latif.dev",
    supabaseUrl: readTrimmed(process.env.NEXT_PUBLIC_SUPABASE_URL),
    supabasePublishableKey: readTrimmed(
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    ),
    cloudinaryCloudName: readTrimmed(
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
    ),
    posthogKey: readTrimmed(process.env.NEXT_PUBLIC_POSTHOG_KEY),
    posthogHost:
      readTrimmed(process.env.NEXT_PUBLIC_POSTHOG_HOST) ||
      "https://us.i.posthog.com",
  };
}

/**
 * Server-only environment reader for BFF Route Handlers and service adapters.
 * Never import this helper into Client Components when reading secrets.
 */
export function getServerEnv() {
  const emailProviderRaw = readTrimmed(
    process.env.EMAIL_PROVIDER
  ).toLowerCase();
  const smtpPortParsed = Number.parseInt(
    readTrimmed(process.env.SMTP_PORT),
    10
  );

  return {
    supabaseUrl: readTrimmed(process.env.NEXT_PUBLIC_SUPABASE_URL),
    supabasePublishableKey: readTrimmed(
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    ),
    supabaseServiceRoleKey: readTrimmed(process.env.SUPABASE_SERVICE_ROLE_KEY),
    emailProvider: (emailProviderRaw === "smtp" ? "smtp" : "resend") as
      "resend" | "smtp",
    resendApiKey: readTrimmed(process.env.RESEND_API_KEY),
    smtpHost: readTrimmed(process.env.SMTP_HOST),
    smtpPort: Number.isFinite(smtpPortParsed) ? smtpPortParsed : 465,
    smtpSecure: readTrimmed(process.env.SMTP_SECURE) !== "false",
    smtpUser: readTrimmed(process.env.SMTP_USER),
    smtpPass: readTrimmed(process.env.SMTP_PASS),
    contactFromEmail:
      readTrimmed(process.env.CONTACT_FROM_EMAIL) ||
      "Awais Latif <contact@awais-latif.dev>",
    contactToEmail:
      readTrimmed(process.env.CONTACT_TO_EMAIL) || "contact@awais-latif.dev",
    googleAiApiKey: readTrimmed(process.env.GOOGLE_GENERATIVE_AI_API_KEY),
    githubToken: readTrimmed(process.env.GITHUB_TOKEN),
    cronSecret: readTrimmed(process.env.CRON_SECRET),
  };
}
