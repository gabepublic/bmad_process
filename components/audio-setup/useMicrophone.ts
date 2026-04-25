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
    
    // If we already have an active stream that matches current state, don't do anything
    const currentStream = streamRef.current;
    if (currentStream?.active) {
      // Only update state if it's different to prevent unnecessary re-renders
      setStream((prevStream) => {
        if (prevStream === currentStream) {
          return prevStream; // Return same reference to prevent re-render
        }
        return currentStream;
      });
      setPermissionState((prevState) => {
        if (prevState === "granted") {
          return prevState; // Already granted, no need to update
        }
        return "granted";
      });
      return;
    }
    
    setIsRequesting(true);
    setError(null);
    try {
      const newStream = await mediaDevices.getUserMedia({ audio: true });
      // Stop old stream tracks before replacing (only if different stream)
      if (streamRef.current !== newStream) {
        streamRef.current?.getTracks().forEach((t) => t.stop());
      }
      streamRef.current = newStream;
      // Only update state if stream is actually different
      setStream((prevStream) => {
        if (prevStream === newStream) {
          return prevStream; // Same object, return unchanged to prevent re-render
        }
        return newStream;
      });
      setPermissionState((prevState) => {
        if (prevState === "granted") {
          return prevState; // Already granted, no need to update
        }
        return "granted";
      });
    } catch (err) {
      setStream(null);
      streamRef.current = null;
      setPermissionState("denied");
      setError(mapGetUserMediaError(err));
    } finally {
      setIsRequesting(false);
    }
  }, []);

  // Query permission once on mount and listen for changes when supported (Chrome)
  // Don't depend on stream to avoid re-querying on every stream change
  useEffect(() => {
    if (typeof window === "undefined" || !navigator.permissions?.query) return;
    let cancelled = false;
    let permissionStatus: PermissionStatus | null = null;
    
    navigator.permissions
      .query({ name: "microphone" as PermissionName })
      .then((status) => {
        if (cancelled) return;
        permissionStatus = status;
        setPermissionState(status.state as MicPermissionState);
        // Listen for permission changes
        status.onchange = () => {
          if (!cancelled) {
            setPermissionState(status.state as MicPermissionState);
          }
        };
      })
      .catch(() => {});
    
    return () => {
      cancelled = true;
      if (permissionStatus) {
        permissionStatus.onchange = null;
      }
    };
  }, []);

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
