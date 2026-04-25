/**
 * LLM text generation: POST /api/llm with JSON body { "input": "prompt" }.
 * Uses OpenAI Responses API via openai-llm-adapter.
 */
import { NextRequest } from "next/server";
import { createOpenAILLMAdapter } from "@/providers/llm/openai-llm-adapter";

export async function POST(request: NextRequest) {
  let body: { input?: string; model?: string; instructions?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const input = typeof body.input === "string" ? body.input.trim() : "";
  if (!input) {
    return Response.json({ error: "Missing or empty 'input' in body" }, { status: 400 });
  }

  const adapter = createOpenAILLMAdapter({});
  const result = await adapter.generate({
    input,
    ...(body.model && { model: body.model }),
    ...(body.instructions && { instructions: body.instructions }),
  });

  if (!result) {
    return Response.json(
      { error: "Text generation failed. Check server logs and OPENAI_API_KEY." },
      { status: 500 }
    );
  }

  return Response.json({ outputText: result.outputText });
}
