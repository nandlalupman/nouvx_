import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { CareerApplication } from "@/lib/supabase/types";
import { readJsonObject, apiError } from "@/lib/api";
import { enumField, pagination, uuidField } from "@/lib/validation";

const statuses: readonly CareerApplication["status"][] = ["new", "screening", "interview", "offered", "rejected"];

/** GET all applications (admin only) */
export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(request.url);
    const status = url.searchParams.get("status");
    const { page, limit, offset } = pagination(url.searchParams);

    let query = supabase
      .from("career_applications")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (status && status !== "all") {
      query = query.eq("status", enumField(status, statuses));
    }

    const { data, error, count } = await query;

    if (error) {
      return NextResponse.json({ error: "Failed to fetch applications" }, { status: 500 });
    }

    return NextResponse.json({ data, count, page, limit }, { status: 200 });
  } catch (err) {
    return apiError(err, "Admin applications request failed");
  }
}

/** PATCH — update application status */
export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await readJsonObject(request);
    const id = uuidField(body.id);
    const status = enumField(body.status, statuses);

    const { data, error } = await supabase
      .from("career_applications")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: "Failed to update" }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (err) {
    return apiError(err, "Admin applications request failed");
  }
}
