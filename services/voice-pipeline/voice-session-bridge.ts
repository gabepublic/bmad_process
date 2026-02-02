/**
 * Bridges a client WebSocket to AssemblyAI streaming adapter.
 * Server-side only: receives binary audio from client, forwards to AssemblyAI, sends transcript events back.
 *
 * Turn/end-of-sentence timing: set in .env.local (optional):
 *   ASSEMBLYAI_MIN_END_OF_TURN_SILENCE_MS=400   (default 400; lower = faster "end of sentence")
 *   ASSEMBLYAI_MAX_TURN_SILENCE_MS=1280         (default 1280; max silence before forcing end)
 *   ASSEMBLYAI_END_OF_TURN_CONFIDENCE_THRESHOLD=0.4  (0–1; default 0.4)
 */

import type WebSocket from "ws";
import {
  createAssemblyAIAdapter,
  type TurnDetectionOptions,
} from "@/providers/voice-pipeline/assemblyai-adapter";

const STT_SAMPLE_RATE = 16000;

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

  clientWs.on("message", (data: Buffer | ArrayBuffer) => {
    const buf = Buffer.isBuffer(data) ? data : Buffer.from(data as ArrayBuffer);
    adapter.sendAudio(buf);
  });

  clientWs.on("close", () => {
    console.log("[voice-session] WebSocket client disconnected");
    adapter.disconnect();
  });
}
