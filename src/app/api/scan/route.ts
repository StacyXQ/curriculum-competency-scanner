import { NextRequest } from "next/server";
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { extractJsonFromText, cleanReframeId, jsonError } from "@/lib/utils";
import { ComponentSkill } from "@/lib/types";

const REFRAME_API = "https://reframe.xq.institute/api/tools/search-competencies";

interface ReframeResult {
  id: string;
  name: string;
  level: number;
  content: string;
  score: number;
  shortDescription: string;
  definition: string;
}

async function searchReframe(
  description: string,
  level: string = "competency",
  resultsCount: number = 10
): Promise<ReframeResult[]> {
  const clientId = process.env.REFRAME_CLIENT_ID;
  const clientSecret = process.env.REFRAME_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    console.error("REFRAME_CLIENT_ID or REFRAME_CLIENT_SECRET not configured");
    return [];
  }

  const params = new URLSearchParams({
    description,
    level,
    resultsCount: String(resultsCount),
  });

  const res = await fetch(`${REFRAME_API}?${params}`, {
    headers: {
      "X-API-Client-ID": clientId,
      "X-API-Client-Secret": clientSecret,
    },
  });

  if (!res.ok) {
    console.error(`Reframe API error: ${res.status} ${res.statusText}`);
    return [];
  }

  const json = await res.json();
  return json?.results ?? json?.data?.results ?? [];
}

function toComponentSkill(s: ReframeResult): ComponentSkill {
  return {
    id: cleanReframeId(s.id),
    name: s.name,
    content: s.content,
    shortDescription: s.shortDescription,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { standards, units } = body;

    if (!Array.isArray(standards) || standards.length === 0 || typeof units !== "string" || !units.trim()) {
      return jsonError("Both standards (array) and units (string) are required", 400);
    }

    if (standards.length > 50) {
      return jsonError("Too many standards. Maximum is 50.", 400);
    }

    if (units.length > 10000) {
      return jsonError("Unit descriptions too long. Maximum is 10,000 characters.", 400);
    }

    const standardsList = standards
      .map(
        (s: { code: string; statement: string }) =>
          `- ${s.code}: ${s.statement}`
      )
      .join("\n");

    // Run 2 parallel Reframe searches: one from standards, one from units
    const [standardsResults, unitsResults] = await Promise.all([
      searchReframe(standardsList.slice(0, 500), "competency", 10),
      searchReframe(units.slice(0, 500), "competency", 10),
    ]);

    // Deduplicate results
    const allResults = [...standardsResults, ...unitsResults];
    const uniqueResults = allResults.filter(
      (r, i, arr) => arr.findIndex((x) => x.id === r.id) === i
    );

    const competencyRef = uniqueResults
      .map((r) => `- "${r.name}" (ID: ${cleanReframeId(r.id)}): ${r.shortDescription}. ${r.definition}`)
      .join("\n");

    const { text } = await generateText({
      model: openai("gpt-4o"),
      maxOutputTokens: 4096,
      prompt: `You are helping a high school teacher team identify the single highest-leverage competency to focus on for the year.

Here are the course standards:
${standardsList}

Here are the unit descriptions for the year:
${units}

Here are relevant XQ competencies found by searching the XQ Competency Framework:
${competencyRef}

CRITICAL RULES:
- Pick exactly ONE competency from the list above.
- The "top_competency" field MUST be the EXACT name from the list (e.g., "Critical Dialogue").
- The "competency_id" field MUST be the EXACT ID from the list (e.g., "FL.ID.3").
- Do NOT invent, combine, or rename competencies. Only use what appears in the list.
- The "related_competencies" must also use EXACT names from the list.

Your task:
1. Review the standards and units to understand what skills students need most.
2. Match those needs against the XQ competencies above.
3. Pick the SINGLE competency that is highest-leverage across the whole course.

Return ONLY a JSON object (no markdown, no code fences):
{
  "top_competency": "exact name from list",
  "competency_id": "exact ID from list",
  "domain": "domain name (FK=Foundational Knowledge, FL=Fundamental Literacies, GC=Generative Citizenship, LL=Learning to Learn, OT=Original Thinking)",
  "rationale": "2-4 sentences explaining why, referencing specific standards and units",
  "why_it_matters": "Why this competency is CRITICAL to success across these specific units and standards. Be specific to this course — reference actual unit topics or standard themes. 2-3 sentences.",
  "how_it_deepens": "How developing this competency helps students engage more deeply with the content and produce better work. Explain the connection between skill development and content mastery. 2-3 sentences.",
  "what_it_looks_like": "Describe what students are actively doing in the specific units or standards that demonstrates this competency. Name the concrete actions, decisions, or products a teacher would observe. Do NOT argue for the competency's value — focus entirely on observable student behavior grounded in these specific activities and deliverables. 2-3 sentences.",
  "supporting_evidence": [
    {
      "reference": "standard code or unit name",
      "description": "REQUIRED: Copy the FULL standard statement text, or quote the relevant portion of the unit description. The reader needs the actual text to understand what is being referenced.",
      "connection": "1-2 sentences explaining how this specific standard or unit relies on the competency"
    }
  ]
  IMPORTANT: Include 5-10 items in supporting_evidence. The whole point is to show that this competency cuts across MANY standards and units — not just one or two. Include a MIX of both standards AND units. If you cannot find at least 5 connections, you have likely picked the wrong competency.,
  "related_competencies": [
    {
      "name": "exact name from list",
      "competency_id": "exact ID from list",
      "reason": "1-2 sentences explaining why this competency is also relevant to this course"
    }
  ]
}`,
    });

    const parsed = extractJsonFromText(text);
    if (parsed && typeof parsed === "object") {
      const result = parsed as Record<string, unknown>;

      // Validate the returned competency exists in our search results
      const cleanResults = uniqueResults.map((r) => ({
        ...r,
        cleanId: cleanReframeId(r.id),
      }));
      const match = cleanResults.find(
        (c) => c.cleanId === result.competency_id || c.name === result.top_competency
      );
      if (match) {
        result.top_competency = match.name;
        result.competency_id = match.cleanId;
        result.competency_definition = match.definition;
      }

      // Fetch component skills for the top competency from Reframe
      const componentSkills = await searchReframe(
        result.top_competency as string,
        "component skills",
        10
      );

      const parentId = result.competency_id as string;
      const relevantSkills = componentSkills.filter((s) =>
        cleanReframeId(s.id).startsWith(parentId + ".")
      );

      result.component_skills = (relevantSkills.length > 0
        ? relevantSkills
        : componentSkills.slice(0, 5)
      ).map(toComponentSkill);

      // Ensure required fields have safe defaults before returning
      const safe = {
        top_competency: typeof result.top_competency === "string" ? result.top_competency : "Unknown",
        competency_id: typeof result.competency_id === "string" ? result.competency_id : undefined,
        competency_definition: typeof result.competency_definition === "string" ? result.competency_definition : undefined,
        domain: typeof result.domain === "string" ? result.domain : undefined,
        rationale: typeof result.rationale === "string" ? result.rationale : "",
        why_it_matters: typeof result.why_it_matters === "string" ? result.why_it_matters : undefined,
        how_it_deepens: typeof result.how_it_deepens === "string" ? result.how_it_deepens : undefined,
        what_it_looks_like: typeof result.what_it_looks_like === "string" ? result.what_it_looks_like : undefined,
        supporting_evidence: Array.isArray(result.supporting_evidence) ? result.supporting_evidence : [],
        related_competencies: Array.isArray(result.related_competencies) ? result.related_competencies : [],
        component_skills: Array.isArray(result.component_skills) ? result.component_skills : [],
        performance_levels: Array.isArray(result.performance_levels) ? result.performance_levels : undefined,
      };

      return Response.json(safe);
    }

    console.error("Scan produced no JSON. Raw text:", text);
    return jsonError("Scan completed but returned no structured result. Try again.", 502);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Scan error:", message, error);
    return jsonError(`Competency scan failed: ${message}`);
  }
}
