import { cookies } from "next/headers";
import { createClient } from "../../lib/supabase/server";
import ReceiptLogin from "./login-client";
import ReceiptClient from "./receipt-client";

export const metadata = { title: "Receipt Studio", robots: { index: false, follow: false } };

const INACTIVITY_LIMIT = 30 * 60 * 1000;

export default async function ReceiptPage() {
  const cookieStore = await cookies();
  const lastActivity = Number(cookieStore.get("receipt_last_activity")?.value || 0);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return <ReceiptLogin />;
  if (!lastActivity || !Number.isFinite(lastActivity) || Date.now() - lastActivity >= INACTIVITY_LIMIT) {
    await supabase.auth.signOut();
    return <ReceiptLogin />;
  }

  const { data: account } = await supabase.from("receipt_accounts").select("username,status").eq("user_id", user.id).maybeSingle();
  if (!account || account.status !== "active") {
    await supabase.auth.signOut();
    return <ReceiptLogin />;
  }
  return <ReceiptClient username={account.username} />;
}
