import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";
import ReceiptAccountsClient from "./accounts-client";

export const metadata = { title: "Receipt Accounts | Admin", robots: { index: false, follow: false } };

export default async function ReceiptAccountsPage() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/admin/login");
  const { data: profile } = await supabase.from("admin_profiles").select("role").eq("id", user.id).maybeSingle();
  if (profile?.role !== "admin") redirect("/admin/login");
  return <ReceiptAccountsClient />;
}
