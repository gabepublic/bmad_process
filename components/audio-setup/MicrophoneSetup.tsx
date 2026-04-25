"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMicrophone } from "./useMicrophone";
import { AudioLevelWaveform } from "./AudioLevelWaveform";
import { LiveTranscription } from "@/components/voice-pipeline/LiveTranscription";

const STORAGE_KEY = "microphone-setup-checked";

/**
 * Story 2.1: Mic permission, waveform, error states.
 */
export function MicrophoneSetup() {
  const {
    requestMic,
    stream,
    error,
    isSupported,
    isRequesting,
    clearError,
    permissionState,
  } = useMicrophone();

  const [hasCheckedSuccessfully, setHasCheckedSuccessfully] = useState(false);
  const hasAutoRequestedRef = useRef(false);
  const isAutoRequestingRef = useRef(false);
  const isMountedRef = useRef(false);

  // Restore persisted "checked" state before paint so the result block doesn't flash away on remount (e.g. after Next.js second GET)
  useLayoutEffect(() => {
    isMountedRef.current = true;
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        setHasCheckedSuccessfully(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (stream && !error) {
      setHasCheckedSuccessfully((prev) => {
        // Only update if changing from false to true to prevent unnecessary re-renders
        if (prev) return prev;
        return true;
      });
      hasAutoRequestedRef.current = false; // Reset when we successfully get a stream
      isAutoRequestingRef.current = false;
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {}
    }
  }, [stream, error]);

  // After remount: if we had previously succeeded and permission is still granted, re-acquire stream so waveform returns without user click
  useEffect(() => {
    // Don't run during SSR or before mount is complete
    if (!isMountedRef.current) {
      return;
    }

    // Reset auto-request flag if stream is cleared
    if (!stream && hasAutoRequestedRef.current) {
      hasAutoRequestedRef.current = false;
      isAutoRequestingRef.current = false;
    }

    if (
      !hasCheckedSuccessfully ||
      permissionState !== "granted" ||
      stream ||
      error ||
      isSupported !== true ||
      hasAutoRequestedRef.current ||
      isAutoRequestingRef.current ||
      isRequesting
    ) {
      return;
    }
    
    hasAutoRequestedRef.current = true;
    isAutoRequestingRef.current = true;
    // Use setTimeout to avoid calling requestMic during render phase and allow Next.js hydration to complete
    const timeoutId = setTimeout(() => {
      // Double-check mounted state and conditions before requesting
      if (
        isMountedRef.current &&
        hasCheckedSuccessfully &&
        permissionState === "granted" &&
        !stream &&
        !error &&
        isSupported === true
      ) {
        requestMic().finally(() => {
          isAutoRequestingRef.current = false;
        });
      } else {
        // Conditions changed, reset flags
        hasAutoRequestedRef.current = false;
        isAutoRequestingRef.current = false;
      }
    }, 200); // Delay to ensure Next.js hydration is complete
    return () => {
      clearTimeout(timeoutId);
      // Don't reset hasAutoRequestedRef here - let it be reset when stream is set
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasCheckedSuccessfully, permissionState, stream, error, isSupported, isRequesting]);

  const knownUnsupported = isSupported === false;
  const showResultBlock = (stream && !error) || hasCheckedSuccessfully;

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

      {!stream && (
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
      )}

      {error && (
        <div
          className="rounded-md border border-red-200 bg-red-50 p-3 text-red-800 dark:border-red-800 dark:bg-red-950/30 dark:text-red-200"
          role="alert"
        >
          <p className="font-medium">{error.message}</p>
          <p className="mt-1 text-sm">{error.recoveryHint}</p>
        </div>
      )}

      {showResultBlock && !error && (
        <div id="microphone-setup-result">
          {stream ? (
            <>
              <p className="mb-2 text-sm text-slate-600 dark:text-slate-400">
                Live level — speak to see the waveform
              </p>
              <AudioLevelWaveform stream={stream} className="rounded border border-slate-200 dark:border-slate-700" />
              <LiveTranscription stream={stream} />
            </>
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Microphone was connected. Click Check microphone to use it again.
            </p>
          )}
        </div>
      )}
        </>
      )}
    </div>
  );
}
