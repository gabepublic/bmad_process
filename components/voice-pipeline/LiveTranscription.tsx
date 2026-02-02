"use client";

import { useSTT } from "@/lib/voice-pipeline/useSTT";

export interface LiveTranscriptionProps {
  stream: MediaStream;
}

/**
 * Story 3.1 / 3.4: Displays live transcript from STT; Start/Stop controls.
 * Reuses MediaStream from Story 2.1 (no duplicate getUserMedia).
 */
export function LiveTranscription({ stream }: LiveTranscriptionProps) {
  const { transcript, isFinal, error, isActive, isConnecting, start, stop } = useSTT(stream);

  const showStatus = isConnecting || isActive || transcript || error;
  const statusText = isConnecting
    ? "Connecting…"
    : isActive && !transcript
      ? "Listening…"
      : transcript;

  return (
    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
      <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">
        Live transcription
      </h3>
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          onClick={start}
          disabled={isActive || isConnecting}
          className="rounded-md bg-slate-700 px-3 py-1.5 text-sm text-white hover:bg-slate-600 disabled:opacity-50 dark:bg-slate-600 dark:hover:bg-slate-500"
        >
          Start transcription
        </button>
        <button
          type="button"
          onClick={() => stop(true)}
          disabled={!isActive}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          Stop
        </button>
      </div>
      {error && (
        <div className="mt-2 text-sm text-red-600 dark:text-red-400" role="alert">
          <p>{error}</p>
          {error.includes("Connection to transcription") && (
            <p className="mt-1 text-xs opacity-90">
              Run <code className="rounded bg-red-100 px-1 dark:bg-red-900/30">pnpm dev:voice</code> and set <code className="rounded bg-red-100 px-1 dark:bg-red-900/30">ASSEMBLYAI_API_KEY</code> in .env.local.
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
    </div>
  );
}
