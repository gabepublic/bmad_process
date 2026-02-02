"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { mapGetUserMediaError, type MicErrorResult } from "@/lib/audio-setup/mapGetUserMediaError";

export type MicPermissionState = "prompt" | "granted" | "denied";

export interface UseMicrophoneResult {
  /** Request mic access (call in user gesture). */
  requestMic: () => Promise<void>;
  /** Current stream when granted; null otherwise. */
  stream: MediaStream | null;
  /** User-facing error when request failed. */
  error: MicErrorResult | null;
  /** Permission state from Permissions API when available. */
  permissionState: MicPermissionState | null;
  /** Whether getUserMedia is supported (null until after mount to avoid hydration mismatch). */
  isSupported: boolean | null;
  /** Whether a request is in progress. */
  isRequesting: boolean;
  /** Clear error (e.g. before retry). */
  clearError: () => void;
}

function getMediaDevices(): MediaDevices | undefined {
  if (typeof window === "undefined") return undefined;
  return navigator.mediaDevices;
}

export function useMicrophone(): UseMicrophoneResult {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<MicErrorResult | null>(null);
  const [permissionState, setPermissionState] = useState<MicPermissionState | null>(null);
  const [isRequesting, setIsRequesting] = useState(false);
  const [isSupported, setIsSupported] = useState<boolean | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Resolve isSupported after mount to avoid SSR/client hydration mismatch
  useEffect(() => {
    setIsSupported(
      !!navigator.mediaDevices?.getUserMedia &&
        typeof navigator.mediaDevices.getUserMedia === "function"
    );
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const requestMic = useCallback(async () => {
    const mediaDevices = getMediaDevices();
    if (!mediaDevices) {
      setError({
        code: "Unknown",
        message: "Microphone is not supported in this context.",
        recoveryHint: "Use HTTPS or localhost and try again.",
      });
      return;
    }
    setIsRequesting(true);
    setError(null);
    try {
      const newStream = await mediaDevices.getUserMedia({ audio: true });
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = newStream;
      setStream(newStream);
      setPermissionState("granted");
    } catch (err) {
      setStream(null);
      streamRef.current = null;
      setPermissionState("denied");
      setError(mapGetUserMediaError(err));
    } finally {
      setIsRequesting(false);
    }
  }, []);

  // Query permission when supported (Chrome)
  useEffect(() => {
    if (typeof window === "undefined" || !navigator.permissions?.query) return;
    let cancelled = false;
    navigator.permissions
      .query({ name: "microphone" as PermissionName })
      .then((status) => {
        if (cancelled) return;
        setPermissionState(status.state as MicPermissionState);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [stream]);

  // Cleanup stream on unmount
  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };
  }, []);

  return {
    requestMic,
    stream,
    error,
    permissionState,
    isSupported,
    isRequesting,
    clearError,
  };
}
