/**
 * Google Cloud Text-to-Speech adapter (Chirp 3 HD).
 * Server-side only: synthesize text to audio; streaming preferred for latency.
 * API key or service account server-side only; never expose in client.
 */

import { TextToSpeechClient } from "@google-cloud/text-to-speech";

const DEFAULT_VOICE = "en-US-Chirp3-HD-Achernar";
const DEFAULT_LANGUAGE = "en-US";
const TTS_TIMEOUT_MS = 5000;

export interface GoogleTTSAdapterConfig {
  /** API key (query param) or leave unset to use Application Default Credentials / service account. */
  apiKey?: string;
  /** Chirp 3 HD voice name (e.g. en-US-Chirp3-HD-Achernar). */
  voiceName?: string;
  languageCode?: string;
  /** Speaking rate 0.25–4.0; default 1.0. */
  speakingRate?: number;
  /** Pitch -20.0–20.0; default 0. */
  pitch?: number;
  /** Called on error with user-safe message (optional). */
  onError?: (userMessage: string) => void;
}

export type SynthesizeSpeechRequest = {
  input: { text: string };
  voice: { languageCode: string; name: string };
  audioConfig: {
    audioEncoding: number;
    speakingRate?: number;
    pitch?: number;
  };
};

export type SynthesizeSpeechResponse = {
  audioContent?: Uint8Array | Buffer;
};

export type TextToSpeechClientLike = {
  synthesizeSpeech(
    request: SynthesizeSpeechRequest,
    options?: { timeout?: number }
  ): Promise<[SynthesizeSpeechResponse, unknown, unknown]>;
};

function mapTtsError(err: Error): string {
  const msg = (err.message ?? "").toLowerCase();
  if (msg.includes("unauthenticated") || msg.includes("401") || msg.includes("403"))
    return "Voice synthesis authorization failed. Please try again later.";
  if (msg.includes("deadline") || msg.includes("timeout") || msg.includes("econnreset"))
    return "Voice synthesis timed out. Please try again.";
  if (msg.includes("quota") || msg.includes("resource_exhausted"))
    return "Voice service limit reached. Please try again later.";
  if (msg.includes("invalid_argument") || msg.includes("400"))
    return "Request to voice service was invalid. Please try again.";
  return "Something went wrong with voice synthesis. Please try again.";
}

/**
 * Create a Google TTS adapter (Chirp 3 HD only).
 * Uses sync synthesizeSpeech; streaming can be added for lower latency.
 */
export function createGoogleTTSAdapter(
  config: GoogleTTSAdapterConfig,
  clientFactory?: () => TextToSpeechClientLike
): {
  synthesize: (text: string) => Promise<Buffer | null>;
} {
  const voiceName = config.voiceName ?? DEFAULT_VOICE;
  const languageCode = config.languageCode ?? DEFAULT_LANGUAGE;
  const onError = config.onError;

  function getClient(): TextToSpeechClientLike {
    if (clientFactory) return clientFactory();
    return new TextToSpeechClient() as unknown as TextToSpeechClientLike;
  }

  async function synthesize(text: string): Promise<Buffer | null> {
    if (!text?.trim()) return null;
    console.log("[google-tts] synthesize start, text length:", text.trim().length);
    let client: TextToSpeechClientLike;
    try {
      client = getClient();
    } catch (err) {
      const e = err instanceof Error ? err : new Error(String(err));
      console.error("[google-tts] getClient() threw:", e.message);
      onError?.(mapTtsError(e));
      return null;
    }
    const request: SynthesizeSpeechRequest = {
      input: { text: text.trim() },
      voice: { languageCode, name: voiceName },
      audioConfig: {
        audioEncoding: 2, // MP3
        ...(config.speakingRate != null && { speakingRate: config.speakingRate }),
        ...(config.pitch != null && { pitch: config.pitch }),
      },
    };
    console.log("[google-tts] request to Google TTS:", { text: request.input.text, voice: request.voice.name, languageCode: request.voice.languageCode });
    try {
      const [response] = await Promise.race([
        client.synthesizeSpeech(request, { timeout: TTS_TIMEOUT_MS }),
        new Promise<never>((_, reject) =>
          setTimeout(
            () => reject(new Error("DEADLINE_EXCEEDED")),
            TTS_TIMEOUT_MS
          )
        ),
      ]);
      const content = response?.audioContent;
      console.log("[google-tts] API responded, has content:", !!content, content ? `length ${content.length}` : "");
      if (!content) return null;
      return Buffer.isBuffer(content) ? content : Buffer.from(content);
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      console.error("[google-tts] synthesis failed:", error.message);
      const userMessage = mapTtsError(error);
      onError?.(userMessage);
      return null;
    }
  }

  return { synthesize };
}
