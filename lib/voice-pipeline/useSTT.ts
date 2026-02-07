"use client";

import { useCallback, useRef, useState } from "react";
import { capturePCM } from "./capturePCM";

const WS_PATH = "/ws/voice-session";

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

export interface UseSTTResult {
  transcript: string;
  isFinal: boolean;
  error: string | null;
  isActive: boolean;
  isConnecting: boolean;
  volume: number;
  setVolume: (value: number) => void;
  start: () => void;
  stop: (clearError?: boolean) => void;
  sendTtsRequest: (text: string) => void;
}

export function useSTT(stream: MediaStream | null): UseSTTResult {
  const [transcript, setTranscript] = useState("");
  const [isFinal, setIsFinal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [volume, setVolumeState] = useState(1);
  const volumeRef = useRef(1);
  const wsRef = useRef<WebSocket | null>(null);
  const captureRef = useRef<ReturnType<typeof capturePCM> | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const sendTtsRequest = useCallback((text: string) => {
    if (typeof text !== "string" || !text.trim()) return;
    const ws = wsRef.current;
    const state = ws?.readyState;
    const open = state === WebSocket.OPEN;
    if (typeof window !== "undefined") {
      console.log("[useSTT] sendTtsRequest:", { readyState: state, OPEN: WebSocket.OPEN, willSend: open, textLength: text.trim().length });
    }
    if (ws && open) {
      ws.send(JSON.stringify({ type: "tts_request", text: text.trim() }));
    }
  }, []);

  const setVolume = useCallback((value: number) => {
    const clamped = Math.max(0, Math.min(1, value));
    setVolumeState(clamped);
    volumeRef.current = clamped;
    gainNodeRef.current?.gain.setValueAtTime(clamped, (audioContextRef.current?.currentTime ?? 0));
  }, []);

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
          data?: string;
        };
        if (data.type === "transcript_updated" || data.type === "transcript_final") {
          if (data.transcript != null) setTranscript(data.transcript);
          if (data.isFinal != null) setIsFinal(data.isFinal);
        }
        if (data.type === "error" && data.userMessage) setError(data.userMessage);
        if (data.type === "ai_audio" && typeof data.data === "string") {
          const buf = base64ToArrayBuffer(data.data);
          if (typeof window === "undefined") return;
          const ctx = audioContextRef.current ?? new AudioContext();
          if (!audioContextRef.current) {
            audioContextRef.current = ctx;
            const gain = ctx.createGain();
            gain.gain.value = volumeRef.current;
            gain.connect(ctx.destination);
            gainNodeRef.current = gain;
          }
          ctx.decodeAudioData(buf).then(
            (decoded) => {
              const source = ctx.createBufferSource();
              source.buffer = decoded;
              source.connect(gainNodeRef.current!);
              source.start(0);
            },
            () => setError("Could not play AI audio.")
          );
        }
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

  return { transcript, isFinal, error, isActive, isConnecting, volume, setVolume, start, stop, sendTtsRequest };
}
