import { NextRequest, NextResponse } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { readJsonObject, apiError, validateRecaptcha } from "@/lib/api";
import { contactFields } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await readJsonObject(request);
    const fields = contactFields(body);
    await validateRecaptcha(body, "contact");
    const supabase = createAdminSupabaseClient();
    const { error } = await supabase.from("contact_submissions").insert(fields);
    if (error) {
      throw error;
    }
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    return apiError(error, "Contact submission failed");
  }
}
