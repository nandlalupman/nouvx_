import { NextRequest, NextResponse } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { readJsonObject, apiError, validateRecaptcha } from "@/lib/api";
import { newsletterFields } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await readJsonObject(request);
    const fields = newsletterFields(body);
    await validateRecaptcha(body, "newsletter");
    const supabase = createAdminSupabaseClient();
    const { error } = await supabase.from("newsletter_subscriptions").insert(fields);
    if (error) {
      if (error.code === "23505") return NextResponse.json({ error: "This email is already subscribed." }, { status: 409 });
      throw error;
    }
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    return apiError(error, "Newsletter subscription failed");
  }
}
