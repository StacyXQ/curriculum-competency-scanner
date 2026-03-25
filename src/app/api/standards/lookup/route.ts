import { NextRequest } from "next/server";
import { generateText, stepCountIs } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { createMCPClient } from "@ai-sdk/mcp";
import { extractJsonFromText, jsonError } from "@/lib/utils";

export async function POST(req: NextRequest) {
  const mcpClient = await createMCPClient({
    transport: {
      type: "http",
      url: "https://kg.mcp.learningcommons.org/mcp",
    },
  });

  try {
    const { statementCode, jurisdiction } = await req.json();

    if (!statementCode) {
      return jsonError("statementCode is required", 400);
    }

    const tools = await mcpClient.tools();

    const { text } = await generateText({
      model: anthropic("claude-sonnet-4-6"),
      maxOutputTokens: 1024,
      tools,
      stopWhen: stepCountIs(5),
      prompt: `Look up the education standard with code: ${statementCode}${jurisdiction ? `. Jurisdiction: ${jurisdiction}` : ""}.

Use the find_standard_statement tool to retrieve it. Then return ONLY a JSON object (no markdown, no code fences) with these keys:
- "code": the standard code
- "statement": the full standard statement text
- "jurisdiction": the jurisdiction (if any)
- "framework": the framework name (if available)
- "uuid": the caseIdentifierUUID (if available)`,
    });

    const parsed = extractJsonFromText(text);
    if (parsed) {
      return Response.json(parsed);
    }

    return jsonError("Could not parse standard from response");
  } catch (error) {
    console.error("Standards lookup error:", error);
    return jsonError("Failed to look up standard");
  } finally {
    await mcpClient.close();
  }
}
