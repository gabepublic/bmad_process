"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSTT } from "@/lib/voice-pipeline/useSTT";

export interface LiveTranscriptionProps {
  stream: MediaStream;
}

const TTS_API_TEST_TEXT = "Hello, this is a test of the text to speech.";
const TTS_API_TEST_TEXT_HARDCODED_TEXT = "Hello, this is a test of the text to speech with hard-coded text.";

/**
 * Story 3.1 / 3.4: Displays live transcript from STT; Start/Stop controls.
 * Reuses MediaStream from Story 2.1 (no duplicate getUserMedia).
 * Simulates LLM response: when transcript is final, sends statusText to Google TTS.
 */
export function LiveTranscription({ stream }: LiveTranscriptionProps) {
  const { transcript, isFinal, error, isActive, isConnecting, volume, setVolume, start, stop, sendTtsRequest, textToSpeak } = useSTT(stream);
  const lastTtsSentRef = useRef("");
  const [ttsApiError, setTtsApiError] = useState<string | null>(null);
  const [ttsApiLoading, setTtsApiLoading] = useState(false);

  const testTtsViaApi = useCallback(async () => {
    setTtsApiError(null);
    setTtsApiLoading(true);
    try {
      const res = await fetch(`/api/tts?text=${encodeURIComponent(TTS_API_TEST_TEXT_HARDCODED_TEXT)}`);
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setTtsApiError((body as { error?: string }).error ?? `TTS failed (${res.status}). Check server terminal for [google-tts] logs.`);
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.onended = () => URL.revokeObjectURL(url);
      await audio.play();
    } catch (e) {
      setTtsApiError(e instanceof Error ? e.message : "Could not play TTS.");
    } finally {
      setTtsApiLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isFinal && transcript && transcript !== lastTtsSentRef.current) {
      lastTtsSentRef.current = transcript;
      sendTtsRequest(transcript);
    }
    // Keep lastTtsSentRef so "Test TTS (recorded audio earlier)" can re-send it
  }, [isFinal, transcript, sendTtsRequest]);

  const showStatus = isConnecting || isActive || transcript || error;
  const statusText = isConnecting
    ? "Connecting…"
    : isActive && !transcript
      ? "Listening…"
      : transcript;

  return (
    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
      <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">
        Live Conversation
      </h3>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <span>Volume</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="h-2 w-24 accent-slate-700 dark:accent-slate-400"
            aria-label="Session volume"
          />
          <span className="w-8 tabular-nums">{Math.round(volume * 100)}%</span>
        </label>
        <span className="flex-1" />
        <span className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={start}
            disabled={isActive || isConnecting}
            className="rounded-md bg-slate-700 px-3 py-1.5 text-sm text-white hover:bg-slate-600 disabled:opacity-50 dark:bg-slate-600 dark:hover:bg-slate-500"
          >
            Start Conversation
          </button>
          <button
            type="button"
            onClick={() => stop(true)}
            disabled={!isActive}
            className="rounded-md bg-slate-700 px-3 py-1.5 text-sm text-white hover:bg-slate-600 disabled:opacity-50 dark:bg-slate-600 dark:hover:bg-slate-500"
          >
            Stop Conversation
          </button>
        </span>
        <button
          type="button"
          onClick={() => sendTtsRequest(lastTtsSentRef.current || TTS_API_TEST_TEXT)}
          disabled={!isActive}
          className="rounded-md border border-emerald-500 bg-emerald-50 px-3 py-1.5 text-sm text-emerald-700 hover:bg-emerald-100 disabled:opacity-50 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/40"
          title="Re-send last AssemblyAI final transcript over WebSocket, or test phrase if none yet."
        >
          Generate TTS (last message)
        </button>
        <button
          type="button"
          onClick={testTtsViaApi}
          disabled={ttsApiLoading}
          className="rounded-md border border-emerald-500 bg-emerald-50 px-3 py-1.5 text-sm text-emerald-700 hover:bg-emerald-100 disabled:opacity-50 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/40"
          title="Test TTS via /api/tts — no session needed. Check server terminal for [google-tts] logs."
        >
          {ttsApiLoading ? "TTS…" : "Test TTS (hard-coded text)"}
        </button>
      </div>
      {ttsApiError && (
        <p className="mt-2 text-sm text-red-600 dark:text-red-400" role="alert">
          {ttsApiError}
        </p>
      )}
      {error && (
        <div className="mt-2 text-sm text-red-600 dark:text-red-400" role="alert">
          <p>{error}</p>
          {error.includes("Connection to transcription") && (
            <p className="mt-1 text-xs opacity-90">
              Run <code className="rounded bg-red-100 px-1 dark:bg-red-900/30">pnpm dev:voice</code> and set <code className="rounded bg-red-100 px-1 dark:bg-red-900/30">ASSEMBLYAI_API_KEY</code> in .env.local.
            </p>
          )}
          {error.includes("Voice synthesis") && (
            <p className="mt-1 text-xs opacity-90">
              Ensure <code className="rounded bg-red-100 px-1 dark:bg-red-900/30">GOOGLE_APPLICATION_CREDENTIALS</code> in .env.local points to your service account JSON. See <code className="rounded bg-red-100 px-1 dark:bg-red-900/30">docs/implementation-artifacts/google-tts-credentials.md</code>.
            </p>
          )}
        </div>
      )}
      {showStatus && !error && (
        <p className="mt-2 min-h-[1.5rem] text-sm text-slate-800 dark:text-slate-200">
          {statusText}
          {isFinal && transcript && (
            <span className="ml-1 text-slate-500 dark:text-slate-400">(final)</span>
          )}
        </p>
      )}
      {textToSpeak && (
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400" aria-label="AI response text">
          <span className="font-medium text-slate-700 dark:text-slate-300">AI: </span>
          {textToSpeak}
        </p>
      )}
    </div>
  );
}
