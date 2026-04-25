/**
 * OpenAI text generation adapter (Responses API).
 * Server-side only: generate text from a prompt.
 * API key server-side only; never expose in client.
 * @see https://developers.openai.com/api/docs/guides/text
 */

import OpenAI from "openai";

const DEFAULT_MODEL = "gpt-4o-mini";
const LLM_TIMEOUT_MS = 30_000;

export interface OpenAILLMAdapterConfig {
  /** API key; defaults to process.env.OPENAI_API_KEY. */
  apiKey?: string;
  /** Model name (e.g. gpt-4o-mini, gpt-4o, gpt-4). */
  model?: string;
  /** System/developer instructions (optional). */
  instructions?: string;
  /** Max output tokens (optional). */
  maxOutputTokens?: number;
  /** Called on error with user-safe message (optional). */
  onError?: (userMessage: string) => void;
}

export type GenerateTextRequest = {
  /** User prompt. */
  input: string;
  /** Override model for this request (optional). */
  model?: string;
  /** Override instructions for this request (optional). */
  instructions?: string;
};

export type GenerateTextResponse = {
  /** Aggregated text output from the model. */
  outputText: string;
};

export type OpenAIClientLike = {
  responses: {
    create(params: {
      model: string;
      input: string;
      instructions?: string;
      max_output_tokens?: number;
      stream?: false;
    }): Promise<{ output_text?: string }>;
  };
};

function mapLLMError(err: Error): string {
  const msg = (err.message ?? "").toLowerCase();
  if (msg.includes("unauthorized") || msg.includes("401") || msg.includes("403") || msg.includes("invalid_api_key"))
    return "LLM authorization failed. Check OPENAI_API_KEY.";
  if (msg.includes("rate_limit") || msg.includes("429"))
    return "LLM rate limit reached. Please try again later.";
  if (msg.includes("timeout") || msg.includes("econnreset") || msg.includes("deadline"))
    return "LLM request timed out. Please try again.";
  if (msg.includes("context_length") || msg.includes("maximum context"))
    return "Input too long. Please shorten your message.";
  if (msg.includes("invalid") || msg.includes("400"))
    return "Invalid request to LLM. Please try again.";
  return "Something went wrong with text generation. Please try again.";
}

/**
 * Create an OpenAI LLM adapter using the Responses API.
 */
export function createOpenAILLMAdapter(
  config: OpenAILLMAdapterConfig,
  clientFactory?: () => OpenAIClientLike
): {
  generate: (request: GenerateTextRequest) => Promise<GenerateTextResponse | null>;
} {
  const model = config.model ?? DEFAULT_MODEL;
  const onError = config.onError;

  function getClient(): OpenAIClientLike {
    if (clientFactory) return clientFactory();
    const apiKey = config.apiKey ?? process.env.OPENAI_API_KEY;
    if (!apiKey) throw new Error("OPENAI_API_KEY is not set");
    return new OpenAI({ apiKey }) as unknown as OpenAIClientLike;
  }

  async function generate(request: GenerateTextRequest): Promise<GenerateTextResponse | null> {
    const input = request.input?.trim();
    if (!input) return null;

    const effectiveModel = request.model ?? model;
    const effectiveInstructions = request.instructions ?? config.instructions;

    let client: OpenAIClientLike;
    try {
      client = getClient();
    } catch (err) {
      const e = err instanceof Error ? err : new Error(String(err));
      console.error("[openai-llm] getClient() threw:", e.message);
      onError?.(mapLLMError(e));
      return null;
    }

    try {
      const response = await Promise.race([
        client.responses.create({
          model: effectiveModel,
          input,
          stream: false,
          ...(effectiveInstructions != null && { instructions: effectiveInstructions }),
          ...(config.maxOutputTokens != null && { max_output_tokens: config.maxOutputTokens }),
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("LLM request timed out")), LLM_TIMEOUT_MS)
        ),
      ]);

      const outputText = (response as { output_text?: string }).output_text ?? "";
      return { outputText };
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      console.error("[openai-llm] generate failed:", error.message);
      onError?.(mapLLMError(error));
      return null;
    }
  }

  return { generate };
}
