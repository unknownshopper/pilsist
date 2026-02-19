import { createClient } from "@supabase/supabase-js";

let cachedClient: ReturnType<typeof createClient> | null = null;

function normalizeEnvValue(value: string | undefined) {
  if (!value) return value;
  const trimmed = value.trim();
  if (
    (trimmed.startsWith("\"") && trimmed.endsWith("\"")) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function normalizeSupabaseAnonKey(value: string | undefined) {
  const normalized = normalizeEnvValue(value);
  if (!normalized) return normalized;
  return normalized.replace(/\s+/g, "");
}

export function getSupabaseClient() {
  if (cachedClient) return cachedClient;

  const supabaseUrl = normalizeEnvValue(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const supabaseAnonKey = normalizeSupabaseAnonKey(
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  if (
    process.env.NODE_ENV === "development" &&
    typeof window !== "undefined" &&
    (supabaseAnonKey?.includes("\n") || supabaseAnonKey?.includes("\r"))
  ) {
    console.warn(
      "Supabase anon key contains line breaks. Fix .env.local so NEXT_PUBLIC_SUPABASE_ANON_KEY is a single line.",
    );
  }

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables.",
    );
  }

  cachedClient = createClient(supabaseUrl, supabaseAnonKey);
  return cachedClient;
}

export function getSupabase() {
  if (typeof window === "undefined") {
    throw new Error("Supabase client is only available in the browser.");
  }
  return getSupabaseClient();
}
