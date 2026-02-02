"use client";

import { useCallback, useRef, useState } from "react";
import { capturePCM } from "./capturePCM";

const WS_PATH = "/ws/voice-session";

export interface UseSTTResult {
  transcript: string;
  isFinal: boolean;
  error: string | null;
  isActive: boolean;
  isConnecting: boolean;
  start: () => void;
  stop: (clearError?: boolean) => void;
}

export function useSTT(stream: MediaStream | null): UseSTTResult {
  const [transcript, setTranscript] = useState("");
  const [isFinal, setIsFinal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const captureRef = useRef<ReturnType<typeof capturePCM> | null>(null);

  const stop = useCallback((clearError = false) => {
    captureRef.current?.stop();
    captureRef.current = null;
    wsRef.current?.close();
    wsRef.current = null;
    setIsActive(false);
    setIsConnecting(false);
    if (clearError) setError(null);
  }, []);

  const start = useCallback(() => {
    if (!stream?.active) {
      setError("No microphone stream. Grant microphone access first.");
      return;
    }
    stop(true);
    setTranscript("");
    setIsFinal(false);
    setError(null);
    setIsConnecting(true);

    const protocol = typeof window !== "undefined" && window.location.protocol === "https:" ? "wss:" : "ws:";
    const host = typeof window !== "undefined" ? window.location.host : "localhost:3000";
    const wsUrl = `${protocol}//${host}${WS_PATH}`;
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.binaryType = "arraybuffer";
    ws.onopen = () => {
      setIsConnecting(false);
      setIsActive(true);
      captureRef.current = capturePCM({
        stream,
        onChunk: (buffer) => {
          if (ws.readyState === WebSocket.OPEN) ws.send(buffer);
        },
        onError: (err) => {
          setError(err.message ?? "Audio capture failed.");
        },
      });
    };
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data as string) as {
          type?: string;
          transcript?: string;
          isFinal?: boolean;
          userMessage?: string;
        };
        if (data.type === "transcript_updated" || data.type === "transcript_final") {
          if (data.transcript != null) setTranscript(data.transcript);
          if (data.isFinal != null) setIsFinal(data.isFinal);
        }
        if (data.type === "error" && data.userMessage) setError(data.userMessage);
      } catch {
        // ignore non-JSON
      }
    };
    ws.onerror = () => {
      setError("Connection to transcription service failed. Try again.");
    };
    ws.onclose = () => {
      setIsConnecting(false);
      stop(false);
    };
  }, [stream, stop]);

  return { transcript, isFinal, error, isActive, isConnecting, start, stop };
}
