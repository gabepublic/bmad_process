/**
 * Standalone TTS test: GET /api/tts?text=Hello
 * Returns MP3 or JSON error. No WebSocket/session required.
 */
import { NextRequest } from "next/server";
import { createGoogleTTSAdapter } from "@/providers/voice-pipeline/google-tts-adapter";

const DEFAULT_TEXT = "Hello, this is a test of the text to speech.";

export async function GET(request: NextRequest) {
  const text = request.nextUrl.searchParams.get("text")?.trim() || DEFAULT_TEXT;
  const adapter = createGoogleTTSAdapter({});
  const audio = await adapter.synthesize(text);
  if (!audio) {
    return Response.json(
      { error: "TTS synthesis failed. Check server logs and GOOGLE_APPLICATION_CREDENTIALS." },
      { status: 500 }
    );
  }
  return new Response(audio, {
    headers: { "Content-Type": "audio/mpeg" },
  });
}
