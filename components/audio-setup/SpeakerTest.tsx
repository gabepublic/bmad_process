"use client";

import { useRef, useState, useCallback } from "react";

const TEST_CLIP_SRC = "/audio/speaker-test.mp3";

/** Minimal 0-second WAV so the element has a valid source when static file is missing. */
const FALLBACK_AUDIO_SRC =
  "data:audio/wav;base64,UklGRjIAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAAABmYWN0BAAAAAAAAABkYXRhAAAAAA==";

/** Play a short audible tone via Web Audio API when no file is available (user gesture required). */
async function playTone(volume: number): Promise<void> {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.frequency.value = 440;
    osc.type = "sine";
    gainNode.gain.value = Math.max(0, Math.min(1, volume));
    osc.start(0);
    osc.stop(ctx.currentTime + 0.35);
  } catch {
    // ignore if Web Audio not supported
  }
}

export interface SpeakerTestProps {
  onConfirm?: () => void;
  confirmLabel?: string;
}

/**
 * Story 2.2: Speaker/volume test — play test clip, volume slider, replay, confirm.
 * Playback starts only on user gesture (browser autoplay policy).
 * No speaker permission: browsers do not ask for permission to play audio.
 */
export function SpeakerTest({
  onConfirm,
  confirmLabel = "Continue",
}: SpeakerTestProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const usingToneFallbackRef = useRef(false);
  const [volume, setVolume] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const applyVolume = useCallback((el: HTMLAudioElement | null, v: number) => {
    if (el) el.volume = v;
  }, []);

  const handlePlay = useCallback(() => {
    setError(null);
    setHasInteracted(true);
    const el = audioRef.current;
    if (!el) return;
    el.volume = volume;
    el.currentTime = 0;
    el.play().then(
      () => {
        usingToneFallbackRef.current = false;
      },
      () => {
        el.src = FALLBACK_AUDIO_SRC;
        el.load();
        usingToneFallbackRef.current = true;
        playTone(volume);
      }
    );
  }, [volume]);

  const handleReplay = useCallback(() => {
    setError(null);
    if (usingToneFallbackRef.current) {
      playTone(volume);
      return;
    }
    const el = audioRef.current;
    if (!el) return;
    el.volume = volume;
    el.currentTime = 0;
    el.play().then(
      () => {},
      () => {
        usingToneFallbackRef.current = true;
        playTone(volume);
      }
    );
  }, [volume]);

  const handleVolumeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = Number(e.target.value);
      setVolume(v);
      applyVolume(audioRef.current, v);
    },
    [applyVolume]
  );

  const handleConfirm = useCallback(() => {
    onConfirm?.();
  }, [onConfirm]);

  const handleLoadError = useCallback(() => {
    const el = audioRef.current;
    if (!el || el.src === FALLBACK_AUDIO_SRC) return;
    el.src = FALLBACK_AUDIO_SRC;
    el.load();
    setError(null);
  }, []);

  return (
    <div
      data-testid="speaker-test"
      className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900"
    >
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
        Speaker test
      </h2>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Play the test clip and adjust volume so you can hear the AI interviewer clearly.
        No speaker permission is needed — browsers play audio without asking.
      </p>

      <audio
        ref={audioRef}
        src={TEST_CLIP_SRC}
        onError={handleLoadError}
        preload="metadata"
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handlePlay}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
        >
          Play test
        </button>
        <button
          type="button"
          onClick={handleReplay}
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          Replay
        </button>
      </div>

      <div>
        <label htmlFor="volume" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Volume
        </label>
        <input
          id="volume"
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={handleVolumeChange}
          className="w-full accent-slate-700 dark:accent-slate-300"
        />
      </div>

      {error && (
        <div
          className="rounded-md border border-amber-200 bg-amber-50 p-3 text-amber-800 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200"
          role="alert"
        >
          <p className="text-sm">{error}</p>
        </div>
      )}

      {onConfirm && (
        <div className="mt-2">
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!hasInteracted}
            className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-green-700 dark:hover:bg-green-800"
          >
            {confirmLabel}
          </button>
          {!hasInteracted && (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Play the test clip and adjust volume before continuing.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
