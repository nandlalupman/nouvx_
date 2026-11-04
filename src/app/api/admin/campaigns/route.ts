import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { readJsonObject, apiError } from "@/lib/api";
import { campaignFields, uuidField, ValidationError } from "@/lib/validation";

/** GET all campaigns (admin — includes inactive) */
export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("campaigns")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: "Failed to fetch campaigns" }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (err) {
    return apiError(err, "Admin campaign request failed");
  }
}

/** POST — create new campaign */
export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const fields = campaignFields(await readJsonObject(request));

    const { data, error } = await supabase
      .from("campaigns")
      .insert({ ...fields, title: fields.title! })
      .select()
      .single();

    if (error) {
      console.error("Campaign create error:", error);
      return NextResponse.json({ error: "Failed to create campaign" }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 201 });
  } catch (err) {
    return apiError(err, "Admin campaign request failed");
  }
}

/** PATCH — update existing campaign */
export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await readJsonObject(request);
    const id = uuidField(body.id);
    const updates = campaignFields(body, true);
    if ("start_date" in updates || "end_date" in updates) {
      const { data: current, error } = await supabase.from("campaigns").select("start_date, end_date").eq("id", id).single();
      if (error || !current) return NextResponse.json({ error: "Campaign not found" }, { status: 404 });
      const start = updates.start_date === undefined ? current.start_date : updates.start_date;
      const end = updates.end_date === undefined ? current.end_date : updates.end_date;
      if (start && end && start > end) throw new ValidationError("Campaign end date must follow its start date.");
    }

    const { data, error } = await supabase
      .from("campaigns")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: "Failed to update campaign" }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (err) {
    return apiError(err, "Admin campaign request failed");
  }
}

/** DELETE — delete campaign */
export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(request.url);
    const id = uuidField(url.searchParams.get("id"));

    if (!id) {
      return NextResponse.json({ error: "Campaign id is required" }, { status: 400 });
    }

    const { error } = await supabase
      .from("campaigns")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: "Failed to delete campaign" }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    return apiError(err, "Admin campaign request failed");
  }
}
