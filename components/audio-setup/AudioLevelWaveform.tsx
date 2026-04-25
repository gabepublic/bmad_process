"use client";

import { useEffect, useRef } from "react";

interface AudioLevelWaveformProps {
  stream: MediaStream | null;
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Renders real-time waveform from analyser (getByteTimeDomainData).
 * Story 2.1 AC #2: visual waveform and real-time level feedback.
 */
export function AudioLevelWaveform({
  stream,
  className = "",
  width = 300,
  height = 80,
}: AudioLevelWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const animationRef = useRef<number>(0);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (!stream || stream.getAudioTracks().length === 0) {
      // Cleanup if stream is removed
      if (streamRef.current && !stream) {
        cancelAnimationFrame(animationRef.current);
        audioContextRef.current?.close();
        audioContextRef.current = null;
        analyserRef.current = null;
        streamRef.current = null;
      }
      return;
    }
    
    // If this is the same stream object, don't reinitialize
    if (streamRef.current === stream && audioContextRef.current && analyserRef.current) {
      return;
    }
    
    if (typeof window === "undefined" || typeof AudioContext === "undefined") return;
    
    // Cleanup previous stream's audio context if it exists
    if (audioContextRef.current && streamRef.current !== stream) {
      cancelAnimationFrame(animationRef.current);
      audioContextRef.current.close();
      audioContextRef.current = null;
      analyserRef.current = null;
    }

    let audioContext: AudioContext;
    let source: MediaStreamAudioSourceNode;
    let analyser: AnalyserNode;
    try {
      audioContext = new AudioContext();
      source = audioContext.createMediaStreamSource(stream);
      analyser = audioContext.createAnalyser();
    } catch {
      return;
    }
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.8;
    source.connect(analyser);

    audioContextRef.current = audioContext;
    analyserRef.current = analyser;
    streamRef.current = stream;
    const ac = audioContext;
    const an = analyser;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const context: CanvasRenderingContext2D = ctx;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    function draw() {
      animationRef.current = requestAnimationFrame(draw);
      an.getByteTimeDomainData(dataArray);

      context.fillStyle = "rgb(15 23 42)";
      context.fillRect(0, 0, width, height);

      context.lineWidth = 2;
      context.strokeStyle = "rgb(34 197 94)";
      context.beginPath();

      const sliceWidth = width / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i]! / 128;
        const y = (v * height) / 2 + height / 2;
        if (i === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
        x += sliceWidth;
      }
      context.lineTo(width, height / 2);
      context.stroke();
    }
    draw();

    return () => {
      cancelAnimationFrame(animationRef.current);
      ac.close();
      audioContextRef.current = null;
      analyserRef.current = null;
      // Don't clear streamRef here - let it be cleared when stream becomes null
    };
  }, [stream, width, height]);

  if (!stream) return null;

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className={className}
      aria-label="Live microphone level"
    />
  );
}
