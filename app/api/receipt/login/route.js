import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";
import { createAdminClient } from "../../../../lib/supabase/admin";

export async function POST(request) {
  try {
    const { username, password } = await request.json();
    const clean = String(username || "").trim().toLowerCase();
    if (!/^[a-zA-Z0-9._-]{3,32}$/.test(clean) || typeof password !== "string" || password.length < 12) {
      return NextResponse.json({ error: "Invalid username or password." }, { status: 400 });
    }
    const admin = createAdminClient();
    const { data: account } = await admin.from("receipt_accounts")
      .select("user_id,status,username").eq("username", clean).maybeSingle();
    if (!account || account.status !== "active") {
      return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
    }
    const supabase = await createClient();
    const email = `${clean.toLowerCase()}@receipt.omogiwa.com`;
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to sign in right now." }, { status: 500 });
  }
}
