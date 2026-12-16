import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";
import { createAdminClient } from "../../../../lib/supabase/admin";

const SESSION_COOKIE = "receipt_last_activity";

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
    const email = `${clean}@receipt.omogiwa.com`;
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, String(Date.now()), {
      httpOnly: true, secure: process.env.NODE_ENV === "production",
      sameSite: "lax", path: "/", maxAge: 30 * 60,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Unable to sign in right now." }, { status: 500 });
  }
}
