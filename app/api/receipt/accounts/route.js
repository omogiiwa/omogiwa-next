import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";
import { createAdminClient } from "../../../../lib/supabase/admin";

async function requireSiteAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from("admin_profiles").select("role").eq("id", user.id).maybeSingle();
  return profile?.role === "admin" ? user : null;
}

export async function GET() {
  if (!await requireSiteAdmin()) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const admin = createAdminClient();
  const { data, error } = await admin.from("receipt_accounts")
    .select("user_id,username,status,created_at").order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: "Could not load accounts." }, { status: 500 });
  return NextResponse.json({ accounts: data });
}

export async function POST(request) {
  const actor = await requireSiteAdmin();
  if (!actor) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  try {
    const body = await request.json();
    const username = String(body.username || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!/^[a-zA-Z0-9._-]{3,32}$/.test(username) || password.length < 12) {
      return NextResponse.json({ error: "Use a 3–32 character username and a password of at least 12 characters." }, { status: 400 });
    }
    const admin = createAdminClient();
    const email = `${username.toLowerCase()}@receipt.omogiwa.com`;
    const { data: created, error: createError } = await admin.auth.admin.createUser({
      email, password, email_confirm: true, app_metadata: { app: "receipt" }
    });
    if (createError || !created.user) {
      return NextResponse.json({ error: createError?.message || "Account creation failed." }, { status: 400 });
    }
    const { error: insertError } = await admin.from("receipt_accounts").insert({
      user_id: created.user.id, username, created_by: actor.id
    });
    if (insertError) {
      await admin.auth.admin.deleteUser(created.user.id);
      return NextResponse.json({ error: "Could not save account. The username may already exist." }, { status: 409 });
    }
    return NextResponse.json({ ok: true, username }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create account." }, { status: 500 });
  }
}

export async function PATCH(request) {
  if (!await requireSiteAdmin()) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  try {
    const { userId, status, password } = await request.json();
    const admin = createAdminClient();
    if (password !== undefined) {
      if (typeof password !== "string" || password.length < 12) {
        return NextResponse.json({ error: "New passwords must be at least 12 characters." }, { status: 400 });
      }
      const { error } = await admin.auth.admin.updateUserById(userId, { password });
      if (error) return NextResponse.json({ error: "Password reset failed." }, { status: 400 });
      return NextResponse.json({ ok: true });
    }
    if (!["active", "disabled"].includes(status)) return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    const { error } = await admin.from("receipt_accounts").update({ status, updated_at: new Date().toISOString() }).eq("user_id", userId);
    if (error) return NextResponse.json({ error: "Account update failed." }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to update account." }, { status: 500 });
  }
}
