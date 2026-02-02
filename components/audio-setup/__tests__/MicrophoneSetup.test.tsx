import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, cleanup, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MicrophoneSetup } from "../MicrophoneSetup";

describe("MicrophoneSetup", () => {
  const mockStream = {
    active: true,
    getAudioTracks: () => [{ kind: "audio" }],
    getTracks: () => [],
  } as unknown as MediaStream;

  beforeEach(() => {
    vi.stubGlobal("navigator", {
      mediaDevices: {
        getUserMedia: vi.fn(),
      },
      permissions: undefined,
    });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows Check microphone button and Proceed disabled until mic works", async () => {
    (navigator.mediaDevices.getUserMedia as ReturnType<typeof vi.fn>).mockResolvedValue(mockStream);

    render(<MicrophoneSetup />);

    expect(screen.getByRole("button", { name: /check microphone/i })).toBeInTheDocument();
    const proceed = screen.getByRole("button", { name: /continue to speaker test/i });
    expect(proceed).toBeDisabled();
  });

  it("enables Proceed and shows waveform after successful getUserMedia", async () => {
    (navigator.mediaDevices.getUserMedia as ReturnType<typeof vi.fn>).mockResolvedValue(mockStream);

    render(<MicrophoneSetup />);
    const checkBtn = screen.getByRole("button", { name: /check microphone/i });
    await userEvent.click(checkBtn);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /continue to speaker test/i })).not.toBeDisabled();
    });
    expect(screen.getByLabelText(/live microphone level/i)).toBeInTheDocument();
  });

  it("shows error message when getUserMedia rejects with NotAllowedError", async () => {
    (navigator.mediaDevices.getUserMedia as ReturnType<typeof vi.fn>).mockRejectedValue(
      new DOMException("Denied", "NotAllowedError")
    );

    const { getByRole } = render(<MicrophoneSetup />);
    await userEvent.click(getByRole("button", { name: /check microphone/i }));

    await waitFor(() => {
      const alert = screen.getByRole("alert");
      expect(alert).toBeInTheDocument();
      expect(within(alert).getByText(/denied/i)).toBeInTheDocument();
      expect(within(alert).getByText(/browser or site settings/i)).toBeInTheDocument();
    });
    expect(screen.getByRole("button", { name: /continue to speaker test/i })).toBeDisabled();
  });

  it("calls onProceed when Proceed is clicked after mic is granted", async () => {
    (navigator.mediaDevices.getUserMedia as ReturnType<typeof vi.fn>).mockResolvedValue(mockStream);

    const onProceed = vi.fn();
    render(<MicrophoneSetup onProceed={onProceed} />);
    await userEvent.click(screen.getByRole("button", { name: /check microphone/i }));

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /continue to speaker test/i })).not.toBeDisabled();
    });

    await userEvent.click(screen.getByRole("button", { name: /continue to speaker test/i }));
    expect(onProceed).toHaveBeenCalledTimes(1);
  });

  it("enables Proceed from the start when allowProceedWithoutMic is true", async () => {
    const onProceed = vi.fn();
    render(<MicrophoneSetup onProceed={onProceed} allowProceedWithoutMic />);

    const proceed = screen.getByRole("button", { name: /continue to speaker test/i });
    expect(proceed).not.toBeDisabled();

    await userEvent.click(proceed);
    expect(onProceed).toHaveBeenCalledTimes(1);
  });
});
