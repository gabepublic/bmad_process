/**
 * Capture PCM 16-bit 16kHz from MediaStream for AssemblyAI streaming.
 * Uses AudioContext + ScriptProcessor; downsamples from context sample rate to 16kHz.
 * Single source of truth: reuse MediaStream from Story 2.1 (no duplicate getUserMedia).
 */

const TARGET_SAMPLE_RATE = 16000;
const CHUNK_MS = 50;
const TARGET_FRAMES_PER_CHUNK = Math.floor((TARGET_SAMPLE_RATE * CHUNK_MS) / 1000);

function floatToInt16(float32: Float32Array, int16: Int16Array): void {
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
}

export interface CapturePCMOptions {
  stream: MediaStream;
  onChunk: (buffer: ArrayBuffer) => void;
  onError?: (err: Error) => void;
}

export interface CapturePCMResult {
  stop: () => void;
}

/**
 * Starts capturing PCM from stream and calls onChunk with Int16 PCM at 16kHz.
 * Returns stop() to release resources.
 */
export function capturePCM(options: CapturePCMOptions): CapturePCMResult {
  const { stream, onChunk } = options;
  const audioContext = new AudioContext();
  const source = audioContext.createMediaStreamSource(stream);
  const inputSampleRate = audioContext.sampleRate;
  const ratio = inputSampleRate / TARGET_SAMPLE_RATE;

  const bufferSize = 4096;
  const processor = audioContext.createScriptProcessor(bufferSize, 1, 1);
  const neededForChunk = Math.ceil(TARGET_FRAMES_PER_CHUNK * ratio);
  const floatBuffer: number[] = [];

  processor.onaudioprocess = (event) => {
    const input = event.inputBuffer.getChannelData(0);
    for (let i = 0; i < input.length; i++) floatBuffer.push(input[i]);

    while (floatBuffer.length >= neededForChunk) {
      const slice = floatBuffer.splice(0, neededForChunk);
      const downsampledLength = TARGET_FRAMES_PER_CHUNK;
      const downsampled = new Float32Array(downsampledLength);
      for (let i = 0; i < downsampledLength; i++) {
        const srcIdx = (i / downsampledLength) * slice.length;
        downsampled[i] = slice[Math.floor(srcIdx)] ?? 0;
      }
      const int16 = new Int16Array(downsampledLength);
      floatToInt16(downsampled, int16);
      onChunk(int16.buffer);
    }
  };

  source.connect(processor);
  processor.connect(audioContext.destination);

  return {
    stop: () => {
      processor.disconnect();
      source.disconnect();
      audioContext.close().catch(() => {});
    },
  };
}
