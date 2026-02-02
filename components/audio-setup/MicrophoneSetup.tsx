"use client";

import { useMicrophone } from "./useMicrophone";
import { AudioLevelWaveform } from "./AudioLevelWaveform";
import { LiveTranscription } from "@/components/voice-pipeline/LiveTranscription";

export interface MicrophoneSetupProps {
  onProceed?: () => void;
  proceedLabel?: string;
  /** When true, "Continue to speaker test" is always enabled so users can test speaker first. */
  allowProceedWithoutMic?: boolean;
}

/**
 * Story 2.1: Mic permission, waveform, error states. Proceed when mic works or when allowProceedWithoutMic.
 */
export function MicrophoneSetup({
  onProceed,
  proceedLabel = "Continue to speaker test",
  allowProceedWithoutMic = false,
}: MicrophoneSetupProps) {
  const {
    requestMic,
    stream,
    error,
    isSupported,
    isRequesting,
    clearError,
    permissionState,
  } = useMicrophone();

  const micWorking = !!stream && stream.active;
  const canProceed = micWorking || allowProceedWithoutMic;

  const handleProceed = () => {
    if (canProceed && onProceed) onProceed();
  };

  const knownUnsupported = isSupported === false;

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
        Microphone setup
      </h2>
      {knownUnsupported ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-800 dark:bg-red-950/30 dark:text-red-200" role="alert">
          <p className="font-medium">Microphone not supported</p>
          <p className="mt-1 text-sm">
            Use HTTPS or localhost. This browser may not support microphone access.
          </p>
        </div>
      ) : (
        <>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Allow microphone access so we can capture your voice. You’ll see a live
        level when it’s working.
      </p>
      {permissionState === "granted" && !stream && !error && (
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Access already granted. Click Check microphone to use it.
        </p>
      )}
      {permissionState === "denied" && !stream && !error && (
        <p className="text-sm text-amber-700 dark:text-amber-300">
          Microphone access was previously denied. Enable in browser or site
          settings and click Check microphone to try again.
        </p>
      )}

      <div>
        <button
          type="button"
          onClick={() => {
            clearError();
            requestMic();
          }}
          disabled={isRequesting}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
        >
          {isRequesting ? "Checking…" : "Check microphone"}
        </button>
      </div>

      {error && (
        <div
          className="rounded-md border border-red-200 bg-red-50 p-3 text-red-800 dark:border-red-800 dark:bg-red-950/30 dark:text-red-200"
          role="alert"
        >
          <p className="font-medium">{error.message}</p>
          <p className="mt-1 text-sm">{error.recoveryHint}</p>
        </div>
      )}

      {stream && !error && (
        <div>
          <p className="mb-2 text-sm text-slate-600 dark:text-slate-400">
            Live level — speak to see the waveform
          </p>
          <AudioLevelWaveform stream={stream} className="rounded border border-slate-200 dark:border-slate-700" />
          <LiveTranscription stream={stream} />
        </div>
      )}

      <div className="mt-2">
        <button
          type="button"
          onClick={handleProceed}
          disabled={!canProceed}
          className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-green-700 dark:hover:bg-green-800"
        >
          {proceedLabel}
        </button>
        {!micWorking && (
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {allowProceedWithoutMic
              ? "You can test the speaker first if you prefer, or check the microphone above."
              : "Grant microphone access and see the level before continuing."}
          </p>
        )}
      </div>
        </>
      )}
    </div>
  );
}
