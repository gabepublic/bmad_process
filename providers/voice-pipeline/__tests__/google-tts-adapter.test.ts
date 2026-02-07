import { describe, it, expect, vi, beforeEach } from "vitest";
import { createGoogleTTSAdapter } from "../google-tts-adapter";

describe("Google TTS adapter", () => {
  const mockSynthesizeSpeech = vi.fn();
  const mockClient = {
    synthesizeSpeech: mockSynthesizeSpeech,
  };

  beforeEach(() => {
    mockSynthesizeSpeech.mockReset();
  });

  it("returns audio buffer when synthesis succeeds", async () => {
    const audioBytes = new Uint8Array([1, 2, 3]);
    mockSynthesizeSpeech.mockResolvedValue([
      { audioContent: audioBytes },
      undefined,
      {},
    ]);

    const adapter = createGoogleTTSAdapter(
      { credentials: {} },
      () => mockClient as never
    );
    const result = await adapter.synthesize("Hello world");

    expect(result).toBeInstanceOf(Buffer);
    expect(Buffer.isBuffer(result)).toBe(true);
    expect(result.length).toBe(3);
    expect(mockSynthesizeSpeech).toHaveBeenCalledWith(
      expect.objectContaining({
        input: { text: "Hello world" },
        voice: expect.objectContaining({
          languageCode: "en-US",
          name: expect.stringMatching(/Chirp3-HD|chirp/i),
        }),
      }),
      expect.anything()
    );
  });

  it("maps API errors to user-safe message and does not throw", async () => {
    mockSynthesizeSpeech.mockRejectedValue(new Error("UNAUTHENTICATED"));

    const adapter = createGoogleTTSAdapter(
      { credentials: {} },
      () => mockClient as never
    );
    const result = await adapter.synthesize("Hi");

    expect(result).toBeNull();
    expect(mockSynthesizeSpeech).toHaveBeenCalled();
  });

  it("maps timeout errors to user message", async () => {
    mockSynthesizeSpeech.mockRejectedValue(new Error("DEADLINE_EXCEEDED"));

    const adapter = createGoogleTTSAdapter(
      { credentials: {} },
      () => mockClient as never
    );
    const result = await adapter.synthesize("Hi");

    expect(result).toBeNull();
  });

  it("uses custom voice name when provided", async () => {
    mockSynthesizeSpeech.mockResolvedValue([
      { audioContent: new Uint8Array(0) },
      undefined,
      {},
    ]);

    const adapter = createGoogleTTSAdapter(
      { credentials: {}, voiceName: "en-US-Chirp3-HD-Zephyr" },
      () => mockClient as never
    );
    await adapter.synthesize("Test");

    expect(mockSynthesizeSpeech).toHaveBeenCalledWith(
      expect.objectContaining({
        voice: expect.objectContaining({ name: "en-US-Chirp3-HD-Zephyr" }),
      }),
      expect.anything()
    );
  });
});
