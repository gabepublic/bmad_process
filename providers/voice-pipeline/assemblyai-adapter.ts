/**
 * AssemblyAI Streaming v3 WebSocket adapter (Node).
 * Connects to wss://streaming.assemblyai.com/v3/ws, streams PCM, emits transcript events.
 * API key server-side only; never expose in client.
 */

import WebSocket from "ws";

const ASSEMBLYAI_WS_URL = "wss://streaming.assemblyai.com/v3/ws";

const WS_OPEN = 1;

type WsLike = Pick<WebSocket, "send" | "close"> & {
  on(event: string, handler: (data?: unknown) => void): void;
  readyState?: number;
};

export interface TranscriptEvent {
  transcript: string;
  isFinal: boolean;
}

export interface AdapterErrorEvent {
  message: string;
  userMessage: string;
}

/**
 * Turn/end-of-sentence detection. AssemblyAI uses these to decide when to emit
 * a final transcript (end_of_turn: true). Lower silence = faster final, more
 * mid-sentence cuts. Higher silence = waits longer before "end of sentence".
 */
export interface TurnDetectionOptions {
  /** Confidence threshold 0–1 for end-of-turn (default 0.4). */
  endOfTurnConfidenceThreshold?: number;
  /** Min silence in ms when confident (default 400). Shorter = faster final. */
  minEndOfTurnSilenceMs?: number;
  /** Max silence in ms before forcing end-of-turn (default 1280). */
  maxTurnSilenceMs?: number;
}

export interface AssemblyAIAdapterOptions {
  apiKey: string;
  sampleRate: number;
  /** Optional: when to consider speech "end of sentence" (final transcript). */
  turnDetection?: TurnDetectionOptions;
  onTranscriptUpdated?: (event: TranscriptEvent) => void;
  onTranscriptFinal?: (event: TranscriptEvent) => void;
  onError?: (event: AdapterErrorEvent) => void;
}

export interface AssemblyAIAdapter {
  connect: () => void;
  sendAudio: (buffer: ArrayBuffer | Buffer) => void;
  disconnect: () => void;
}

function mapAdapterError(err: Error): string {
  const msg = err.message?.toLowerCase() ?? "";
  if (msg.includes("econnrefused") || msg.includes("connection")) return "Connection to transcription service failed. Check your connection and try again.";
  if (msg.includes("timeout")) return "Transcription timed out. Please try again.";
  if (msg.includes("unauthorized") || msg.includes("401")) return "Transcription service authorization failed. Please contact support.";
  return "Something went wrong with transcription. Please try again.";
}

const RETRY_DELAYS_MS = [1000, 2000, 4000];
const MAX_RETRIES = 3;

export function createAssemblyAIAdapter(
  options: AssemblyAIAdapterOptions,
  wsFactory?: () => WsLike
): AssemblyAIAdapter {
  const { apiKey, sampleRate, turnDetection, onTranscriptUpdated, onTranscriptFinal, onError } = options;
  let ws: WsLike | null = null;
  let retryCount = 0;
  let retryTimeout: ReturnType<typeof setTimeout> | null = null;
  const sendBuffer: Buffer[] = [];

  function flushBuffer() {
    if (!ws || (ws.readyState ?? 0) !== WS_OPEN) return;
    while (sendBuffer.length > 0) {
      const buf = sendBuffer.shift();
      if (buf) ws.send(buf);
    }
  }

  function connect() {
    if (wsFactory) {
      ws = wsFactory();
    } else {
      const params = new URLSearchParams({
        sample_rate: String(sampleRate),
        encoding: "pcm_s16le",
      });
      if (turnDetection?.endOfTurnConfidenceThreshold != null) {
        params.set("end_of_turn_confidence_threshold", String(turnDetection.endOfTurnConfidenceThreshold));
      }
      if (turnDetection?.minEndOfTurnSilenceMs != null) {
        params.set("min_end_of_turn_silence_when_confident", String(turnDetection.minEndOfTurnSilenceMs));
      }
      if (turnDetection?.maxTurnSilenceMs != null) {
        params.set("max_turn_silence", String(turnDetection.maxTurnSilenceMs));
      }
      const url = `${ASSEMBLYAI_WS_URL}?${params.toString()}`;
      ws = new WebSocket(url, { headers: { Authorization: apiKey } }) as WsLike;
    }

    if (!wsFactory) {
      (ws as WebSocket).on("open", () => {
        console.log("[assemblyai] WebSocket to AssemblyAI opened");
        flushBuffer();
      });
      (ws as WebSocket).on("close", () => {
        console.log("[assemblyai] WebSocket to AssemblyAI closed");
      });
    }

    ws.on("message", (data: unknown) => {
      try {
        const raw = typeof data === "string" ? data : (data as Buffer).toString("utf8");
        const msg = JSON.parse(raw) as { type?: string; transcript?: string; end_of_turn?: boolean };
        if (msg.type === "Turn" && msg.transcript != null) {
          const event: TranscriptEvent = { transcript: msg.transcript, isFinal: !!msg.end_of_turn };
          onTranscriptUpdated?.(event);
          if (msg.end_of_turn) onTranscriptFinal?.(event);
        }
      } catch {
        // ignore malformed messages (do not crash)
      }
    });

    ws.on("error", (data: unknown) => {
      const err = data instanceof Error ? data : new Error(String(data));
      if (ws?.close) ws.close();
      ws = null;
      if (wsFactory || retryCount >= MAX_RETRIES) {
        onError?.({
          message: err.message ?? "Unknown error",
          userMessage: mapAdapterError(err),
        });
        return;
      }
      const delay = RETRY_DELAYS_MS[retryCount] ?? RETRY_DELAYS_MS[RETRY_DELAYS_MS.length - 1];
      retryCount++;
      retryTimeout = setTimeout(() => {
        retryTimeout = null;
        connect();
      }, delay);
    });
  }

  function sendAudio(buffer: ArrayBuffer | Buffer) {
    if (!ws) return;
    const buf = Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer);
    if (wsFactory) {
      ws.send(buf);
    } else if ((ws as WebSocket).readyState === WS_OPEN) {
      ws.send(buf);
    } else {
      sendBuffer.push(buf);
    }
  }

  function disconnect() {
    if (retryTimeout != null) {
      clearTimeout(retryTimeout);
      retryTimeout = null;
    }
    retryCount = MAX_RETRIES;
    sendBuffer.length = 0;
    if (ws?.close) ws.close();
    ws = null;
  }

  return { connect, sendAudio, disconnect };
}
