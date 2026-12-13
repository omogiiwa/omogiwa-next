import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";

export async function GET(request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });

    const { data: profile } = await supabase
      .from("admin_profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin") {
      return NextResponse.json({ error: "You are not authorised to access these files." }, { status: 403 });
    }

    const path = new URL(request.url).searchParams.get("path") || "";
    if (!/^\d{10,}-[0-9a-f-]{36}-[a-z0-9._-]{1,180}$/i.test(path)) {
      return NextResponse.json({ error: "Invalid file reference." }, { status: 400 });
    }

    const { data: inquiry, error: inquiryError } = await supabase
      .from("hire_inquiries")
      .select("id")
      .contains("uploaded_files", [{ path }])
      .limit(1)
      .maybeSingle();

    if (inquiryError || !inquiry) {
      return NextResponse.json({ error: "Attachment not found." }, { status: 404 });
    }

    const { data, error } = await supabase.storage
      .from("hire-files")
      .createSignedUrl(path, 60, { download: true });

    if (error || !data?.signedUrl) {
      console.error("Hire attachment signing failed:", error);
      return NextResponse.json({ error: "Could not prepare this attachment." }, { status: 500 });
    }

    return NextResponse.redirect(data.signedUrl);
  } catch (error) {
    console.error("Hire attachment download failed:", error);
    return NextResponse.json({ error: "Could not download this attachment." }, { status: 500 });
  }
}
