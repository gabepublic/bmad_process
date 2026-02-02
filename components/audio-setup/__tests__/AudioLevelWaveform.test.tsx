import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { AudioLevelWaveform } from "../AudioLevelWaveform";

describe("AudioLevelWaveform", () => {
  const mockStream = {
    getAudioTracks: () => [{ kind: "audio" }],
  } as unknown as MediaStream;

  const mockAnalyser = {
    fftSize: 256,
    smoothingTimeConstant: 0.8,
    frequencyBinCount: 128,
    getByteTimeDomainData: vi.fn(),
  };

  beforeEach(() => {
    vi.stubGlobal("AudioContext", vi.fn().mockImplementation(() => ({
      createMediaStreamSource: () => ({ connect: vi.fn() }),
      createAnalyser: () => mockAnalyser,
      close: vi.fn(),
    })));
    vi.stubGlobal("requestAnimationFrame", vi.fn((cb: () => void) => {
      cb();
      return 1;
    }));
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    // JSDOM does not implement canvas.getContext; mock to avoid "Not implemented" throw
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("returns null when stream is null", () => {
    const { container } = render(<AudioLevelWaveform stream={null} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders canvas with aria-label when stream has audio tracks", () => {
    render(<AudioLevelWaveform stream={mockStream} />);
    const canvas = screen.getByLabelText(/live microphone level/i);
    expect(canvas).toBeInTheDocument();
    expect(canvas.tagName).toBe("CANVAS");
  });
});
