/**
 * Bridges a client WebSocket to AssemblyAI STT and Google TTS.
 * Server-side only: binary → STT; JSON tts_request → TTS → ai_audio.
 *
 * Turn/end-of-sentence timing: set in .env.local (optional):
 *   ASSEMBLYAI_MIN_END_OF_TURN_SILENCE_MS=400   (default 400; lower = faster "end of sentence")
 *   ASSEMBLYAI_MAX_TURN_SILENCE_MS=1280         (default 1280; max silence before forcing end)
 *   ASSEMBLYAI_END_OF_TURN_CONFIDENCE_THRESHOLD=0.4  (0–1; default 0.4)
 *
 * TTS: Google Chirp 3 HD via createGoogleTTSAdapter. Uses Application Default Credentials
 * or GOOGLE_APPLICATION_CREDENTIALS. For testing without LLM, client may send
 * { type: "tts_request", text: "..." }; in 3.3 this will be driven by LLM response.
 */

import type WebSocket from "ws";
import { createOpenAILLMAdapter } from "@/providers/llm/openai-llm-adapter";
import {
  createAssemblyAIAdapter,
  type TurnDetectionOptions,
} from "@/providers/voice-pipeline/assemblyai-adapter";
import { createGoogleTTSAdapter } from "@/providers/voice-pipeline/google-tts-adapter";

const STT_SAMPLE_RATE = 16000;
const TTS_LATENCY_TARGET_MS = 800;

function getTurnDetectionFromEnv(): TurnDetectionOptions | undefined {
  const minSilence = process.env.ASSEMBLYAI_MIN_END_OF_TURN_SILENCE_MS;
  const maxSilence = process.env.ASSEMBLYAI_MAX_TURN_SILENCE_MS;
  const confidence = process.env.ASSEMBLYAI_END_OF_TURN_CONFIDENCE_THRESHOLD;
  if (minSilence == null && maxSilence == null && confidence == null) return undefined;
  const opts: TurnDetectionOptions = {};
  const minMs = minSilence != null ? parseInt(minSilence, 10) : NaN;
  const maxMs = maxSilence != null ? parseInt(maxSilence, 10) : NaN;
  const conf = confidence != null ? parseFloat(confidence) : NaN;
  if (!Number.isNaN(minMs)) opts.minEndOfTurnSilenceMs = minMs;
  if (!Number.isNaN(maxMs)) opts.maxTurnSilenceMs = maxMs;
  if (!Number.isNaN(conf)) opts.endOfTurnConfidenceThreshold = conf;
  return Object.keys(opts).length > 0 ? opts : undefined;
}

// TODO: Switch provider based on configuration
export function attachAssemblyAIToClientSocket(
  clientWs: WebSocket,
  apiKey: string
): void {
  console.log("[voice-session] WebSocket client connected");
  const turnDetection = getTurnDetectionFromEnv();
  const adapter = createAssemblyAIAdapter({
    apiKey,
    sampleRate: STT_SAMPLE_RATE,
    turnDetection: Object.keys(turnDetection ?? {}).length > 0 ? turnDetection : undefined,
    onTranscriptUpdated: (event) => {
      if (clientWs.readyState === 1) {
        clientWs.send(
          JSON.stringify({ type: "transcript_updated", ...event })
        );
      }
    },
    onTranscriptFinal: (event) => {
      if (clientWs.readyState === 1) {
        clientWs.send(JSON.stringify({ type: "transcript_final", ...event }));
      }
    },
    onError: (event) => {
      if (clientWs.readyState === 1) {
        clientWs.send(
          JSON.stringify({ type: "error", userMessage: event.userMessage })
        );
      }
    },
  });

  adapter.connect();

// TODO: Switch provider based on configuration
const ttsAdapter = createGoogleTTSAdapter({
    onError: (userMessage) => {
      if (clientWs.readyState === 1) {
        clientWs.send(JSON.stringify({ type: "error", userMessage }));
      }
    },
  });

// TODO: Switch provider based on configuration
const llmAdapter = createOpenAILLMAdapter({
    onError: (userMessage) => {
      if (clientWs.readyState === 1) {
        clientWs.send(JSON.stringify({ type: "error", userMessage }));
      }
    },
  });

  async function handleTtsRequest(text: string): Promise<void> {
    console.log("[voice-session] handleTtsRequest called:", text.slice(0, 60) + (text.length > 60 ? "…" : ""));
    const ttsStart = Date.now();
    if (clientWs.readyState !== 1) return;
    const audio = await ttsAdapter.synthesize(text);
    const ttsMs = Date.now() - ttsStart;
    if (ttsMs > TTS_LATENCY_TARGET_MS) {
      console.warn(`[voice-session] TTS segment latency ${ttsMs}ms exceeds target ${TTS_LATENCY_TARGET_MS}ms`);
    }
    if (!audio && clientWs.readyState === 1) {
      console.warn("[voice-session] TTS returned no audio (check server logs above for error)");
    }
    if (clientWs.readyState === 1 && audio) {
      console.log("[voice-session] TTS success, sending ai_audio, bytes:", audio.length);
      clientWs.send(JSON.stringify({ type: "tts_audio_ready" }));
      clientWs.send(
        JSON.stringify({ type: "ai_audio", data: audio.toString("base64") })
      );
    }
  }

  function sendTtsTextToClient(text: string): void {
    if (clientWs.readyState === 1) {
      clientWs.send(JSON.stringify({ type: "tts_text", text }));
    }
  }

  clientWs.on("message", (data: Buffer | ArrayBuffer | string, isBinary?: boolean) => {
    const buf = Buffer.isBuffer(data) ? data : Buffer.from(data as ArrayBuffer);
    // Node ws passes all frames as Buffer; isBinary=false for text (e.g. tts_request JSON).
    if (isBinary === false) {
      const asString = buf.toString("utf8");
      console.log("[voice-session] received string message, length:", asString.length, "preview:", asString.slice(0, 80));
      try {
        const msg = JSON.parse(asString) as { type?: string; text?: string };
        if (msg.type === "tts_request" && typeof msg.text === "string") {
          const userText = msg.text;
          console.log("[voice-session] TTS request received, text length:", userText.length);
          (async () => {
            try {
              const response = await llmAdapter.generate({ input: userText });
              const textToSpeak = response?.outputText?.trim();
              if (textToSpeak) {
                sendTtsTextToClient(textToSpeak);
                await handleTtsRequest(textToSpeak);
              } else {
                console.warn("[voice-session] LLM returned no text, skipping TTS");
              }
            } catch (err) {
              console.error("[voice-session] LLM or handleTtsRequest failed:", err instanceof Error ? err.message : String(err));
            }
          })();
        }
      } catch {
        // ignore invalid JSON
      }
      return;
    }
    adapter.sendAudio(buf);
  });

  clientWs.on("close", () => {
    console.log("[voice-session] WebSocket client disconnected");
    adapter.disconnect();
  });
}
