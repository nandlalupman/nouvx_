import { NextRequest, NextResponse } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { readJsonObject, apiError, validateRecaptcha } from "@/lib/api";
import { applicationFields } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await readJsonObject(request);
    const fields = applicationFields(body);
    await validateRecaptcha(body, "careers");
    const supabase = createAdminSupabaseClient();
    const { error } = await supabase.from("career_applications").insert(fields);
    if (error) {
      throw error;
    }
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    return apiError(error, "Career application failed");
  }
}
