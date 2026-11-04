import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { pagination } from "@/lib/validation";
import { apiError } from "@/lib/api";

/** GET all subscribers (admin only) */
export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(request.url);
    const { page, limit, offset } = pagination(url.searchParams, 50);

    const { data, error, count } = await supabase
      .from("newsletter_subscriptions")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      return NextResponse.json({ error: "Failed to fetch subscribers" }, { status: 500 });
    }

    return NextResponse.json({ data, count, page, limit }, { status: 200 });
  } catch (err) {
    return apiError(err, "Admin subscribers request failed");
  }
}
