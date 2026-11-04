export class ValidationError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = "ValidationError";
    this.status = status;
  }
}

export function objectBody(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new ValidationError("Please send a JSON object.");
  }
  return value as Record<string, unknown>;
}

export function textField(body: Record<string, unknown>, key: string, max: number, fallback?: string) {
  const value = body[key];
  if ((value === undefined || value === null || value === "") && fallback !== undefined) return fallback;
  if (typeof value !== "string" || !value.trim()) throw new ValidationError(`${key} is required.`);
  const text = value.trim();
  if (text.length > max) throw new ValidationError(`${key} must be at most ${max} characters.`);
  return text;
}

export function emailField(body: Record<string, unknown>) {
  const email = textField(body, "email", 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ValidationError("Please enter a valid email address.");
  return email;
}

export function webUrl(value: string, allowRelative = false) {
  if (/[\u0000-\u0020\u007f\\]/.test(value)) throw new ValidationError("Please enter a valid web address.");
  if (allowRelative && value.startsWith("/") && !value.startsWith("//")) return value;
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol) || !url.hostname || url.username || url.password) throw new Error();
    return url.href;
  } catch {
    throw new ValidationError("Please enter an http or https web address.");
  }
}

export function contactFields(value: unknown) {
  const body = objectBody(value);
  return {
    full_name: textField(body, "full_name", 120),
    email: emailField(body),
    company: textField(body, "company", 180),
    focus_area: textField(body, "focus_area", 180, "Full-Stack Physical AI Platform"),
    timeline: textField(body, "timeline", 120, "Immediate (Production Readiness)"),
    requirements: textField(body, "requirements", 8000),
  };
}

export function applicationFields(value: unknown) {
  const body = objectBody(value);
  return {
    job_id: textField(body, "job_id", 100),
    job_title: textField(body, "job_title", 180),
    full_name: textField(body, "full_name", 120),
    email: emailField(body),
    profile_url: webUrl(textField(body, "profile_url", 2048)),
    background: textField(body, "background", 8000, ""),
  };
}

export function newsletterFields(value: unknown) {
  const body = objectBody(value);
  return { email: emailField(body), source: textField(body, "source", 80, "website") };
}

export function pagination(params: URLSearchParams, defaultLimit = 20) {
  const page = Number(params.get("page") ?? 1);
  const limit = Number(params.get("limit") ?? defaultLimit);
  if (!Number.isSafeInteger(page) || page < 1 || page > 100000 || !Number.isInteger(limit) || limit < 1 || limit > 200) {
    throw new ValidationError("Invalid page or limit. Limit must be between 1 and 200.");
  }
  return { page, limit, offset: (page - 1) * limit };
}

export function enumField<T extends string>(value: unknown, allowed: readonly T[]): T {
  if (typeof value !== "string" || !allowed.includes(value as T)) throw new ValidationError("Invalid status or display location.");
  return value as T;
}

export function uuidField(value: unknown) {
  if (typeof value !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)) {
    throw new ValidationError("A valid record id is required.");
  }
  return value;
}

export function campaignFields(value: unknown, partial = false) {
  const body = objectBody(value);
  const fields: {
    title?: string; description?: string; image_url?: string | null; link_url?: string | null;
    link_text?: string | null; badge_text?: string | null; is_active?: boolean;
    display_location?: "banner" | "popup" | "section"; start_date?: string | null; end_date?: string | null;
  } = {};
  if (!partial || "title" in body) fields.title = textField(body, "title", 180);
  for (const [key, max] of [["description", 2000], ["link_text", 80], ["badge_text", 40]] as const) {
    if (!partial || key in body) fields[key] = textField(body, key, max, key === "description" ? "" : key === "link_text" ? "Learn More" : "NEW");
  }
  for (const key of ["image_url", "link_url"] as const) {
    if (!partial || key in body) {
      const value = textField(body, key, 2048, "");
      fields[key] = value ? webUrl(value, key === "link_url") : null;
    }
  }
  if (!partial || "is_active" in body) {
    if (body.is_active !== undefined && typeof body.is_active !== "boolean") throw new ValidationError("is_active must be true or false.");
    fields.is_active = body.is_active ?? true;
  }
  if (!partial || "display_location" in body) fields.display_location = enumField(body.display_location ?? "banner", ["banner", "popup", "section"] as const);
  for (const key of ["start_date", "end_date"] as const) {
    if (!partial || key in body) {
      const value = body[key];
      if (value === null || value === undefined || value === "") fields[key] = null;
      else if (typeof value === "string" && Number.isFinite(Date.parse(value))) fields[key] = new Date(value).toISOString();
      else throw new ValidationError("Please enter valid campaign dates.");
    }
  }
  if (fields.start_date && fields.end_date && fields.start_date > fields.end_date) throw new ValidationError("Campaign end date must follow its start date.");
  if (partial && Object.keys(fields).length === 0) throw new ValidationError("No supported campaign fields were supplied.");
  return fields;
}
