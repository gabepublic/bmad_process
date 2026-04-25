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

  it("shows Check microphone button", async () => {
    (navigator.mediaDevices.getUserMedia as ReturnType<typeof vi.fn>).mockResolvedValue(mockStream);

    render(<MicrophoneSetup />);

    expect(screen.getByRole("button", { name: /check microphone/i })).toBeInTheDocument();
  });

  it("shows waveform after successful getUserMedia", async () => {
    (navigator.mediaDevices.getUserMedia as ReturnType<typeof vi.fn>).mockResolvedValue(mockStream);

    render(<MicrophoneSetup />);
    await userEvent.click(screen.getByRole("button", { name: /check microphone/i }));

    await waitFor(() => {
      expect(screen.getByLabelText(/live microphone level/i)).toBeInTheDocument();
    });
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
  });
});
