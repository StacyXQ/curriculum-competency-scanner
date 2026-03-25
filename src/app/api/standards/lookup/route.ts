import { NextRequest, NextResponse } from "next/server";
import { generateText, stepCountIs } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { createMCPClient } from "@ai-sdk/mcp";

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
      return NextResponse.json(
        { error: "statementCode is required" },
        { status: 400 }
      );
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

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return NextResponse.json(JSON.parse(jsonMatch[0]));
    }

    return NextResponse.json(
      { error: "Could not parse standard from response" },
      { status: 500 }
    );
  } catch (error) {
    console.error("Standards lookup error:", error);
    return NextResponse.json(
      { error: "Failed to look up standard" },
      { status: 500 }
    );
  } finally {
    await mcpClient.close();
  }
}
