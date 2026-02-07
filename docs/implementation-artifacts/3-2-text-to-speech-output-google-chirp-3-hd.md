# Story 3.2: Text-to-Speech Output (Google Chirp 3 HD)

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user in a conversation,
I want the AI interviewer's responses played as natural speech via Google Chirp 3 HD,
so that it feels like talking to a person.

## Acceptance Criteria

1. **Given** the AI has generated a response, **when** it is played to me, **then** the voice sounds natural (not robotic) and is clearly intelligible (FR6).
2. **Given** the AI is speaking, **when** I adjust volume, **then** playback volume changes and audio does not cut off or stutter (FR6).
3. **Given** TTS is in the voice pipeline, **when** the AI responds after I finish speaking, **then** the full pipeline (STT → LLM → TTS) completes within the <2s latency target where applicable (NFR-001).

## Tasks / Subtasks

- [x] Task 1 (AC: #1) – Integrate Google Chirp 3 HD TTS
  - [x] Add Google Cloud TTS adapter (Chirp 3 HD voices only; streaming requires Chirp 3 HD).
  - [x] Implement synthesize (streaming preferred): receive LLM response text, stream audio back to frontend per architecture.
  - [x] Use natural voice config (persona/speed/pitch per architecture); ensure output is clearly intelligible.
- [x] Task 2 (AC: #2) – Volume and playback
  - [x] Play TTS audio via Web Audio API (or project-standard playback); bind to session volume control.
  - [x] Ensure volume changes apply without cutting off or stuttering playback.
- [x] Task 3 (AC: #3) – Latency and pipeline
  - [x] Align with NFR-001: TTS segment in critical path (architecture target: TTS first chunk <800ms after LLM response).
  - [x] Use streaming TTS where available to reduce time-to-first-byte; integrate with Voice Pipeline events (e.g. `tts_audio_ready`).
- [x] Task 4 (AC: #1, #3) – Voice pipeline integration
  - [x] Connect TTS adapter to Voice Pipeline Module: input = LLM response text, output = audio stream to WebSocket/client.
  - [x] Emit pipeline events.

## Dev Notes

- **FR6 (PRD):** TTS output; natural speech via Google Chirp 3 HD; volume adjustable; no cut-off or stutter. [Source: docs/planning-artifacts/prd-discourser-ai-2026-01-04.md]
- **NFR-001:** End-to-end latency <2s (VAD end-of-speech → first AI audio byte). TTS is final leg; keep TTS segment under ~800ms in critical path. [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#NFR-001]

### Architecture compliance

- **Voice Pipeline Module:** Convert AI text responses to speech via Google TTS; stream audio back to frontend; emit events (e.g. `tts_audio_ready`). [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Component 3: Voice Pipeline Module]
- **External Integration – Google TTS Adapter:** Text-to-speech synthesis, audio format conversion, streaming audio chunks, voice configuration (persona, speed, pitch). Timeout (5s initial target), retry with backoff, circuit breaker. [Source: same, Component 5: External Integration Layer]
- **WebSocket contract:** Server sends `{ type: 'ai_audio', data: '<base64>' }` to client; client plays via Web Audio API or project-standard playback. [Source: same, Message/Event Architecture]
- **Critical path:** User stops speaking → STT → LLM → **TTS first chunk** (<800ms) → playback. [Source: same, Critical Path for NFR-001]
- **Stack:** Next.js 16, React 19, TypeScript. Tailwind, shadcn/ui. [Source: same, Technology Stack]
- **Code layout:** `services/voice-pipeline/`, `providers/voice-pipeline/` (adapters); kebab-case files, PascalCase components, camelCase functions. [Source: same, Development Architecture]

### Technical requirements

- **Google Cloud TTS:** Use Chirp 3 HD voices (required for streaming). Authenticate with API key or service account (server-side only; never expose in client). Prefer server-side: client receives audio stream via WebSocket from our backend; backend calls Google TTS.
- **Streaming:** Use streaming synthesis where supported (StreamingSynthesize / bidirectional streaming) to minimize time-to-first-byte; fallback to synchronous SynthesizeSpeech if streaming unavailable, but prefer streaming for latency.
- **Errors:** Map Google TTS errors and timeouts to user-facing messages; never throw uncaught to session UI. Log for debugging; persist session state; graceful degradation per NFR-013.

### Library / framework requirements

- **Google Cloud TTS:** Use official client (`@google-cloud/text-to-speech` or equivalent for Node). Pin version in package.json. Use Chirp 3 HD voice names (e.g. from docs: Achernar, Achird, Zephyr, etc.) as configured.
- **Playback:** Use Web Audio API or project-standard audio playback on frontend; ensure volume control is wired to session UI.

### File structure requirements

- **New code:** Google TTS adapter under `providers/voice-pipeline` (or equivalent); voice pipeline TTS orchestration under `services/voice-pipeline/`. Do not duplicate STT or LLM code; TTS consumes LLM output from pipeline.
- **API/WebSocket:** TTS runs server-side; audio streamed to client via existing WebSocket `/ws/voice-session/{sessionId}`. Keep API keys on server only.

### Testing requirements

- **Unit:** Adapter: given mock text input, assert audio stream shape and events; errors mapped to safe messages; no uncaught throws.
- **Integration:** With mock Google TTS (or test double): send known text, assert audio format and latency within budget; timeout path returns graceful error.
- **E2E (Playwright):** Optional for 3.2: start session, trigger AI response, assert audio plays and volume control works. Prefer covering in Story 3.3/3.4 when full conversation UI exists.
- **NFR-001:** Instrument TTS segment latency (LLM response received → first audio chunk sent); log p50/p95; alert if p95 > target (e.g. 800ms for TTS leg).

### Previous story intelligence (Story 3.1)

- **Pipeline order:** 3.1 delivers real-time STT (AssemblyAI). This story (3.2) adds TTS: pipeline becomes STT → LLM (3.3) → TTS. For 3.2, assume LLM response text is available as input (mock or stub LLM for testing until 3.3).
- **WebSocket:** 3.1 uses WebSocket for client→server audio and server→client transcript updates. 3.2 adds server→client AI audio on same WebSocket; extend message contract (e.g. `ai_audio` type) without breaking transcript messages.
- **Frontend:** 3.1 does not play AI audio. 3.2 adds playback of TTS stream; reuse same WebSocket connection; use Web Audio API or existing audio stack. Volume control should affect TTS playback (AC #2).
- **Latency:** 3.1 keeps STT segment <500ms. 3.2 must keep TTS segment <800ms so total path (VAD→STT→LLM→TTS→playback) stays <2s. Use streaming TTS to start playback as soon as first chunk arrives.
- **Files:** 3.1 added AssemblyAI adapter and voice-pipeline STT. 3.2 adds Google TTS adapter alongside; same voice-pipeline module, new TTS orchestration.

### Latest tech information (Google Chirp 3 HD TTS)

- **Chirp 3 HD:** Latest TTS generation; 31 distinct voices (astronomical names: Achernar, Achird, Zephyr, etc.). Natural, emotionally resonant speech. [Source: Google Cloud Text-to-Speech Chirp 3 HD docs]
- **Streaming:** Bidirectional streaming (StreamingSynthesize) is in preview; only compatible with Chirp 3 HD. Use for lower latency (receive audio while sending text). Sync fallback: `SynthesizeSpeech`. [Source: Google Cloud TTS – Create audio text streaming]
- **Endpoint:** Cloud Text-to-Speech API (RPC); client library `google-cloud-texttospeech`. Use Vertex AI or Cloud TTS per project choice; architecture specifies "Google Cloud TTS (Chirp 3 HD)".
- **Auth:** API key (query param) or service account (server-side). Store in env (e.g. `GOOGLE_TTS_API_KEY` or service account path), never in client bundle.

### Project context reference

- **Epic 3:** Live Voice Conversation – STT (3.1), TTS (this story), Claude + turn-taking (3.3), session state + UI (3.4). [Source: docs/planning-artifacts/epics.md#Epic 3]
- **Story order:** 3.1 (STT) → 3.2 (TTS) → 3.3 (Claude + turn-taking) → 3.4 (session state + UI). This story delivers TTS only; full conversation flow and turn-taking are 3.3/3.4.
- **Session flow:** User has completed 2.1 (mic) and 2.2 (speaker); session started. Pipeline: audio → STT (3.1) → transcript → LLM (3.3) → response text → TTS (this story) → audio → user.

### References

- [Source: docs/planning-artifacts/epics.md#Story 3.2: Text-to-Speech Output (Google Chirp 3 HD)] – User story and AC
- [Source: docs/planning-artifacts/prd-discourser-ai-2026-01-04.md#FR6, NFR-001] – FR and NFRs
- [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Component 3, 5, Integration Architecture, NFR-001] – Voice pipeline, Google TTS adapter, WebSocket, latency
- [Source: docs/implementation-artifacts/3-1-real-time-speech-to-text-assemblyai.md] – Pipeline order, WebSocket contract, latency targets

## Dev Agent Record

### Agent Model Used

Amelia (Developer Agent)

### Debug Log References

( none )

### Completion Notes List

- Task 1: Added `providers/voice-pipeline/google-tts-adapter.ts` with Chirp 3 HD (default voice en-US-Chirp3-HD-Achernar), sync `synthesize(text)` returning Buffer or null, voice config (speakingRate, pitch), error mapping to user-safe messages, 5s timeout. Unit tests in `providers/voice-pipeline/__tests__/google-tts-adapter.test.ts`. Dependency `@google-cloud/text-to-speech` pinned in package.json.
- Task 2: Extended `lib/voice-pipeline/useSTT.ts` to handle WebSocket message `ai_audio` (base64), decode and play via Web Audio API (AudioContext, decodeAudioData, GainNode). Added `volume` and `setVolume` state; volume slider in `LiveTranscription.tsx` bound to session volume; gain updates without cutting playback.
- Task 3: TTS segment latency instrumented in `voice-session-bridge.ts` (log when >800ms); `tts_audio_ready` emitted before sending first ai_audio chunk.
- Task 4: `voice-session-bridge.ts` creates Google TTS adapter, handles JSON `tts_request` (text) for testing without LLM; synthesizes and sends `ai_audio` (base64) and `tts_audio_ready` on same WebSocket. Binary messages still forwarded to STT. In 3.3, LLM response text will replace tts_request trigger.

### File List

- providers/voice-pipeline/google-tts-adapter.ts (new)
- providers/voice-pipeline/__tests__/google-tts-adapter.test.ts (new)
- lib/voice-pipeline/useSTT.ts (modified)
- components/voice-pipeline/LiveTranscription.tsx (modified)
- services/voice-pipeline/voice-session-bridge.ts (modified)
- docs/implementation-artifacts/sprint-status.yaml (modified)
- docs/implementation-artifacts/3-2-text-to-speech-output-google-chirp-3-hd.md (modified)
- package.json (modified: added @google-cloud/text-to-speech)
