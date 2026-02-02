import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, within, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SpeakerTest } from "../SpeakerTest";

function getSpeakerTestRoot() {
  const roots = screen.getAllByTestId("speaker-test");
  return roots[roots.length - 1];
}

describe("SpeakerTest", () => {
  let mockPlay: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockPlay = vi.fn().mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(mockPlay);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders Play test button", () => {
    render(<SpeakerTest onConfirm={vi.fn()} />);
    const root = getSpeakerTestRoot();
    expect(within(root).getByRole("button", { name: /play test/i })).toBeInTheDocument();
  });

  it("calls play when Play test is clicked", async () => {
    render(<SpeakerTest onConfirm={vi.fn()} />);
    const root = getSpeakerTestRoot();
    await userEvent.click(within(root).getByRole("button", { name: /play test/i }));
    expect(mockPlay).toHaveBeenCalled();
  });

  it("renders volume slider", () => {
    render(<SpeakerTest onConfirm={vi.fn()} />);
    const root = getSpeakerTestRoot();
    expect(within(root).getByLabelText(/volume/i)).toBeInTheDocument();
  });

  it("renders Replay button", () => {
    render(<SpeakerTest onConfirm={vi.fn()} />);
    const root = getSpeakerTestRoot();
    expect(within(root).getByRole("button", { name: /replay/i })).toBeInTheDocument();
  });

  it("renders Confirm/Continue button disabled until played", () => {
    render(<SpeakerTest onConfirm={vi.fn()} />);
    const root = getSpeakerTestRoot();
    const confirmBtn = within(root).getByRole("button", { name: /continue/i });
    expect(confirmBtn).toBeDisabled();
  });

  it("enables Confirm after Play test is clicked and calls onConfirm when Confirm is clicked", async () => {
    const onConfirm = vi.fn();
    render(<SpeakerTest onConfirm={onConfirm} />);
    const root = getSpeakerTestRoot();
    await userEvent.click(within(root).getByRole("button", { name: /play test/i }));

    await waitFor(() => {
      expect(within(root).getByRole("button", { name: /continue/i })).not.toBeDisabled();
    });

    await userEvent.click(within(root).getByRole("button", { name: /continue/i }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});
