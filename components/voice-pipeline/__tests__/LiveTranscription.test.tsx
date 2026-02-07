import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { LiveTranscription } from "../LiveTranscription";
import { useSTT } from "@/lib/voice-pipeline/useSTT";

vi.mock("@/lib/voice-pipeline/useSTT");

const mockUseSTT = vi.mocked(useSTT);

describe("LiveTranscription", () => {
  const mockStream = { active: true } as MediaStream;
  const sendTtsRequest = vi.fn();

  beforeEach(() => {
    sendTtsRequest.mockClear();
    mockUseSTT.mockReturnValue({
      transcript: "",
      isFinal: false,
      error: null,
      isActive: false,
      isConnecting: false,
      volume: 1,
      setVolume: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
      sendTtsRequest,
    });
  });

  afterEach(() => {
    cleanup();
  });

  it("calls sendTtsRequest with transcript when isFinal is true", () => {
    mockUseSTT.mockReturnValue({
      transcript: "Hello world",
      isFinal: true,
      error: null,
      isActive: true,
      isConnecting: false,
      volume: 1,
      setVolume: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
      sendTtsRequest,
    });

    render(<LiveTranscription stream={mockStream} />);

    expect(sendTtsRequest).toHaveBeenCalledWith("Hello world");
  });

  it("does not call sendTtsRequest when isFinal is false", () => {
    mockUseSTT.mockReturnValue({
      transcript: "Partial",
      isFinal: false,
      error: null,
      isActive: true,
      isConnecting: false,
      volume: 1,
      setVolume: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
      sendTtsRequest,
    });

    render(<LiveTranscription stream={mockStream} />);

    expect(sendTtsRequest).not.toHaveBeenCalled();
  });

  it("does not call sendTtsRequest when transcript is empty", () => {
    mockUseSTT.mockReturnValue({
      transcript: "",
      isFinal: true,
      error: null,
      isActive: true,
      isConnecting: false,
      volume: 1,
      setVolume: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
      sendTtsRequest,
    });

    render(<LiveTranscription stream={mockStream} />);

    expect(sendTtsRequest).not.toHaveBeenCalled();
  });

  it("shows Live transcription heading and volume controls", () => {
    const { container } = render(<LiveTranscription stream={mockStream} />);

    expect(container.querySelector("h3")).toHaveTextContent(/live transcription/i);
    expect(screen.getByLabelText(/session volume/i)).toBeInTheDocument();
  });
});
