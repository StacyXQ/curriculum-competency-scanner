import { NextResponse } from "next/server";

/**
 * Extract the first JSON object from a string (e.g., LLM text output).
 * Returns null if no JSON object is found.
 */
export function extractJsonFromText(text: string): unknown | null {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch {
    return null;
  }
}

/**
 * Strip Reframe ID prefixes like "competency-" or "component_skill-".
 */
export function cleanReframeId(rawId: string): string {
  return rawId.replace(/^(competency|component_skill)-/, "");
}

/**
 * Return a JSON error response. Use only in Next.js route handlers.
 */
export function jsonError(message: string, status = 500) {
  return NextResponse.json({ error: message }, { status });
}
