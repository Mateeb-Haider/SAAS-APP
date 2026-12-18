import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Never cache: every call must actually reach Supabase.
export const dynamic = "force-dynamic";

/**
 * Keeps the free-plan Supabase project from being paused for inactivity.
 * Called once a day by the Vercel cron in vercel.json. Supabase only counts
 * requests that hit its API from outside, so this runs one tiny query.
 */
export async function GET(req: NextRequest) {
  // Vercel cron sends "Authorization: Bearer <CRON_SECRET>" when CRON_SECRET is set.
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return NextResponse.json({ ok: false, error: "Supabase env vars missing" }, { status: 500 });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("companions").select("id").limit(1);

  if (error) {
    console.error("Supabase keep-alive failed:", error.message);
    return NextResponse.json({ ok: false, error: error.message }, { status: 503 });
  }

  return NextResponse.json({ ok: true, pingedAt: new Date().toISOString() });
}
