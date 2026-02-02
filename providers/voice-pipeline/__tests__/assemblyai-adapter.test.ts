import { describe, it, expect, vi, beforeEach } from "vitest";
import { createAssemblyAIAdapter } from "../assemblyai-adapter";

type MockWs = {
  send: ReturnType<typeof vi.fn>;
  on: ReturnType<typeof vi.fn>;
  close: ReturnType<typeof vi.fn>;
  _handlers?: Record<string, (d: unknown) => void>;
};

describe("AssemblyAI adapter", () => {
  let mockWs: MockWs;

  beforeEach(() => {
    mockWs = {
      send: vi.fn(),
      on: vi.fn((event: string, handler: (data: unknown) => void) => {
        mockWs._handlers ??= {};
        mockWs._handlers[event] = handler;
        return mockWs;
      }),
      close: vi.fn(),
    };
  });

  it("emits transcript_updated when Turn message received with transcript", () => {
    const onTranscriptUpdated = vi.fn();
    const adapter = createAssemblyAIAdapter(
      {
        apiKey: "test-key",
        sampleRate: 16000,
        onTranscriptUpdated,
      },
      () => mockWs as unknown as WebSocket
    );
    adapter.connect();
    const messageHandler = mockWs._handlers?.message;
    expect(messageHandler).toBeDefined();

    messageHandler?.(
      JSON.stringify({
        type: "Turn",
        transcript: "hello world",
        end_of_turn: false,
      })
    );
    expect(onTranscriptUpdated).toHaveBeenCalledWith(
      expect.objectContaining({ transcript: "hello world", isFinal: false })
    );
  });

  it("emits transcript_final when Turn message has end_of_turn true", () => {
    const onTranscriptFinal = vi.fn();
    const adapter = createAssemblyAIAdapter(
      {
        apiKey: "test-key",
        sampleRate: 16000,
        onTranscriptFinal,
      },
      () => mockWs as unknown as WebSocket
    );
    adapter.connect();
    const messageHandler = mockWs._handlers?.message;

    messageHandler?.(
      JSON.stringify({
        type: "Turn",
        transcript: "done speaking",
        end_of_turn: true,
      })
    );
    expect(onTranscriptFinal).toHaveBeenCalledWith(
      expect.objectContaining({ transcript: "done speaking", isFinal: true })
    );
  });

  it("maps error events to user-safe message and does not throw", () => {
    const onError = vi.fn();
    const adapter = createAssemblyAIAdapter(
      {
        apiKey: "test-key",
        sampleRate: 16000,
        onError,
      },
      () => mockWs as unknown as WebSocket
    );
    adapter.connect();
    const errorHandler = mockWs._handlers?.error;
    expect(errorHandler).toBeDefined();

    errorHandler?.(new Error("Connection refused"));
    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({
        message: expect.any(String),
        userMessage: expect.stringMatching(/transcription|connection|something went wrong/i),
      })
    );
  });

  it("sends binary audio when sendAudio is called", () => {
    const adapter = createAssemblyAIAdapter(
      { apiKey: "k", sampleRate: 16000 },
      () => mockWs as unknown as WebSocket
    );
    adapter.connect();
    const buffer = new ArrayBuffer(4);
    adapter.sendAudio(buffer);
    expect(mockWs.send).toHaveBeenCalledWith(Buffer.from(buffer));
  });
});
