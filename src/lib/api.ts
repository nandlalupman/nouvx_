import { NextResponse } from "next/server";
import { objectBody, ValidationError } from "./validation";
import { verifyRecaptcha } from "./recaptcha";
import { siteUrl } from "./site";

const MAX_BODY_BYTES = 32768;

export async function validateRecaptcha(body: Record<string, unknown>, action: "contact" | "careers" | "newsletter") {
  const hosts = [siteUrl.hostname, siteUrl.hostname.replace(/^www\./, "")];
  if (process.env.NODE_ENV !== "production") hosts.push("localhost", "127.0.0.1");
  const result = await verifyRecaptcha(body.recaptchaToken, action, hosts);
  if (!result.ok) throw new ValidationError(result.error, result.status);
}

export async function readJsonObject(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    throw new ValidationError("Content-Type must be application/json.", 415);
  }
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) throw new ValidationError("Request is too large.", 413);
  const reader = request.body?.getReader();
  if (!reader) throw new ValidationError("A JSON request body is required.");
  const decoder = new TextDecoder();
  let text = "";
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new ValidationError("Request is too large.", 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
  } finally {
    reader.releaseLock();
  }
  try {
    return objectBody(JSON.parse(text));
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    throw new ValidationError("Please send valid JSON.");
  }
}

export function apiError(error: unknown, context: string) {
  if (error instanceof ValidationError) return NextResponse.json({ error: error.message }, { status: error.status });
  console.error(context, error);
  return NextResponse.json({ error: "Unable to complete your request. Please try again." }, { status: 500 });
}
