import { NextRequest, NextResponse } from "next/server";
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { XQ_COMPETENCIES } from "@/lib/competencies-data";

export async function POST(req: NextRequest) {
  try {
    const { standards, units } = await req.json();

    if (!standards?.length || !units?.trim()) {
      return NextResponse.json(
        { error: "Both standards and units are required" },
        { status: 400 }
      );
    }

    const standardsList = standards
      .map(
        (s: { code: string; statement: string }) =>
          `- ${s.code}: ${s.statement}`
      )
      .join("\n");

    const competencyCatalog = XQ_COMPETENCIES.map(
      (c) =>
        `- **${c.name}** (${c.id}, ${c.domain}): ${c.shortDescription}\n  ${c.definition}`
    ).join("\n");

    const { text } = await generateText({
      model: openai("gpt-4o"),
      maxOutputTokens: 4096,
      prompt: `You are helping a high school teacher team identify the single highest-leverage competency to focus on for the year.

Here are the course standards:
${standardsList}

Here are the unit descriptions for the year:
${units}

Here is the full XQ Competency Framework (37 competencies across 5 domains):
${competencyCatalog}

Your task:
1. Review the standards, units, and the full XQ competency catalog above.

2. Identify which XQ competency is the highest-leverage — the one most critical for student success across this entire course. It should:
   - Be required across multiple units and tasks (not just a one-off)
   - Be tightly aligned with the provided standards
   - Be framed as a skill/competency, not a content topic
   - Be an actual competency from the XQ framework above (use the exact name and ID)

3. Return your final answer as ONLY a JSON object (no markdown, no code fences) with these keys:
   - "top_competency": the exact XQ competency name
   - "competency_id": the XQ competency ID (e.g., "FL.ID.3")
   - "domain": the XQ domain name
   - "rationale": 2-4 sentences explaining why this is the highest-leverage competency, referencing patterns across standards and units
   - "supporting_evidence": array of 3-7 strings citing specific standards and/or units that rely on this competency
   - "related_competencies": array of 2-4 other XQ competency names that are also important but secondary`,
    });

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return NextResponse.json(JSON.parse(jsonMatch[0]));
    }

    console.error("Scan produced no JSON. Raw text:", text);
    return NextResponse.json(
      { error: "Scan completed but returned no structured result. Try again." },
      { status: 502 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    console.error("Scan error:", message, error);
    return NextResponse.json(
      { error: `Competency scan failed: ${message}` },
      { status: 500 }
    );
  }
}
