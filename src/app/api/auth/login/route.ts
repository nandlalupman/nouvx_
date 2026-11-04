import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { readJsonObject, apiError } from "@/lib/api";
import { emailField, textField } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await readJsonObject(request);
    const email = emailField(body);
    // Passwords must remain byte-for-byte intact, including deliberate spaces.
    textField(body, "password", 1024);
    const password = body.password as string;

    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    return NextResponse.json({ success: true, user: data.user }, { status: 200 });
  } catch (error) {
    return apiError(error, "Login failed");
  }
}
