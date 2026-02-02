# Story 3.1: Real-Time Speech-to-Text (AssemblyAI)

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user in a conversation,
I want my speech captured and transcribed in real time via AssemblyAI,
so that the AI can understand and respond to what I say.

## Acceptance Criteria

1. **Given** I have completed audio setup and started a session, **when** I speak, **then** my audio streams to AssemblyAI in real time and transcription is available for the conversation context (FR5).
2. **Given** I am speaking in a quiet environment with clear speech, **when** transcription runs, **then** accuracy is sufficient for the AI to maintain coherent conversation context.
3. **Given** there is moderate background noise, **when** I speak, **then** the system handles it gracefully and does not crash (FR5).
4. **Given** a transcription error occurs, **when** the pipeline processes it, **then** the session does not crash (FR5).
5. **Given** the voice pipeline is active, **when** my utterance ends and the AI responds, **then** end-to-end latency from my end-of-speech to first AI audio byte is under 2 seconds for 95% of turns (NFR-001).

## Tasks / Subtasks

- [x] Task 1 (AC: #1, #2) – Stream user audio to AssemblyAI in real time
  - [x] Reuse MediaStream from Story 2.1 (mic already granted); do not re-request microphone.
  - [x] Capture audio in format required by AssemblyAI (e.g. PCM 16-bit, sample rate per API; see Latest Tech below).
  - [x] Establish WebSocket connection to AssemblyAI streaming endpoint (server-side proxy or client→server→AssemblyAI per architecture).
  - [x] Stream audio chunks to AssemblyAI and receive transcript updates (interim + final).
  - [x] Expose transcript(s) to conversation context for downstream LLM/TTS.
- [x] Task 2 (AC: #3, #4) – Resilience: noise and transcription errors
  - [x] Handle moderate background noise without crashing (use AssemblyAI defaults or tune; do not fail on low-confidence segments).
  - [x] On transcription errors or malformed responses: log, surface user-friendly message if needed, do not crash session; retry per architecture (e.g. exponential backoff, circuit breaker).
- [x] Task 3 (AC: #5) – Latency and turn detection
  - [x] Align with NFR-001: end-of-speech (VAD) → STT → transcript available within pipeline budget (architecture target: STT &lt;500ms in critical path).
  - [x] Use AssemblyAI end-of-turn/endpointing where applicable to avoid unnecessary delay; integrate with turn-taking in Story 3.3.
- [x] Task 4 (AC: #1) – Integration with voice pipeline
  - [x] Integrate STT output with Voice Pipeline Module (WebSocket or event contract per architecture: e.g. `transcript_updated`, `transcript_final`).
  - [x] Display the transcription on the `audio-setup` page (Story 2.1).

## Dev Notes

- **FR5 (PRD):** Real-time STT; audio streams to AssemblyAI; transcription errors must not crash session. [Source: docs/planning-artifacts/prd-discourser-ai-2026-01-04.md#FR-005]
- **NFR-001:** End-to-end latency &lt;2s (VAD end-of-speech → first AI audio byte). STT is first leg; keep STT segment under ~500ms in critical path. [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#NFR-001]
- **NFR-008:** STT WER &lt;15% for clear speech; moderate background noise tolerated. [Source: docs/planning-artifacts/prd-discourser-ai-2026-01-04.md#NFR-008]
- **NFR-013:** Timeouts and graceful degradation (e.g. 5s STT timeout initial target); user-friendly errors, no crash. [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Integration Architecture]

### Architecture compliance

- **Voice Pipeline Module:** Accept audio from frontend via WebSocket; forward to AssemblyAI; receive transcripts; emit events (e.g. `transcript_updated`). [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Component 3: Voice Pipeline Module]
- **External Integration – AssemblyAI Adapter:** WebSocket connection management, real-time audio streaming, transcript parsing/normalization, connection retry. Timeout (e.g. 5s), retry with backoff, circuit breaker per architecture. [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Component 5: External Integration Layer]
- **WebSocket contract:** Server exposes e.g. `WS /ws/voice-session/{sessionId}`; client sends binary audio chunks; server sends transcript updates (and later TTS audio). [Source: same, API Design, Message/Event Architecture]
- **Frontend:** Architecture references MediaRecorder for capture and WebSocket for streaming. Reuse mic from Story 2.1; use same MediaStream for STT pipeline (no duplicate getUserMedia). [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Component 1: Frontend Module]
- **Stack:** Next.js 16, React 19, TypeScript. Tailwind (utility-first), shadcn/ui. [Source: same, Technology Stack]
- **Code layout:** `services/voice-pipeline/`, `providers/voice-pipeline` (adapters); naming: kebab-case files, PascalCase components, camelCase functions. [Source: same, Development Architecture]

### Technical requirements

- **AssemblyAI:** Use real-time streaming API (not batch). Authenticate with API key (server-side only; never expose in client). Prefer server-side proxy so client talks to our backend, backend talks to AssemblyAI (keeps key and contract stable).
- **Audio format:** Match AssemblyAI streaming spec (sample_rate required; typical encoding pcm_s16le). Resample/encode in frontend or server as needed; document chosen sample rate in code.
- **Errors:** Map AssemblyAI errors and timeouts to user-facing messages; never throw uncaught to session UI. Log for debugging; persist session state up to last good transcript when possible (NFR-003).
- **Cost:** Log STT usage for cost tracking (architecture: api_costs table, NFR-012). [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#NFR-012]

### Library / framework requirements

- **AssemblyAI:** Use official SDK or documented WebSocket API (v3 streaming endpoint). Pin version in package.json; note in README or ADR if using v3 vs v2 (architecture doc referenced v2; current public API is v3 streaming – use latest stable).
- **WebSocket:** Use project-standard WS library (e.g. `ws` on Node). No new ad-hoc HTTP polling for transcript.

### File structure requirements

- **New code:** AssemblyAI adapter under `providers/voice-pipeline/` (or equivalent per existing layout); voice pipeline STT orchestration under `services/voice-pipeline/`. Do not add duplicate “audio capture” logic; reuse 2.1 capture/streaming entry point.
- **API routes:** If backend proxy is used for AssemblyAI, add under `app/api/` per Next.js layout (e.g. WebSocket upgrade or stream endpoint); keep API key on server only.

### Testing requirements

- **Unit:** Adapter: given mock WebSocket/audio chunks, assert transcript events emitted and errors mapped to safe messages; no uncaught throws.
- **Integration:** With mock AssemblyAI (or test container): send known audio, assert transcript shape and latency within budget; timeout path returns graceful error.
- **E2E (Playwright):** Optional for 3.1: start session, speak, assert transcript appears in UI or session state (if visible). Prefer covering in Story 3.3/3.4 when full conversation UI exists; minimal 3.1 E2E is acceptable.
- **NFR-001:** Instrument STT segment latency (timestamp end-of-speech → transcript_ready); log p50/p95; alert if p95 &gt; target (e.g. 500ms for STT leg). [Source: architecture, NFR-001]

### Previous story intelligence (Story 2.1)

- **Reuse, do not redo:** Microphone permission and MediaStream come from Story 2.1. User has already passed “mic working” and “proceed to speaker test.” For 3.1, assume the same user session has an active MediaStream; pipeline should consume that stream for STT (or get it from the same session context). Do not call `getUserMedia` again for STT unless architecture explicitly separates “setup” vs “session” streams.
- **Audio path:** 2.1 uses `getUserMedia`, AnalyserNode for waveform. For STT, use MediaRecorder or direct capture from same MediaStream in the format AssemblyAI expects (e.g. PCM). Keep one source of truth for “user mic stream” to avoid multiple captures.
- **Errors:** 2.1 established clear error copy and recovery for mic denial/failure. For 3.1, if STT or AssemblyAI fails, use the same tone: clear, actionable message; do not expose stack traces or API keys.
- **Files:** 2.1 added components under audio-setup / session-setup. STT and voice pipeline code belong in `services/voice-pipeline/` and `providers/voice-pipeline/`, not under audio-setup (which is pre-session only).

### Latest tech information (AssemblyAI real-time STT)

- **Endpoint:** AssemblyAI Streaming Speech-to-Text uses **v3** WebSocket: `wss://streaming.assemblyai.com/v3/ws` (EU: `streaming.eu.assemblyai.com`). Architecture doc referenced v2 URL; confirm in current AssemblyAI docs and use v3 if that is the supported API. [Source: AssemblyAI docs – Streaming API]
- **Required:** `sample_rate` (integer) in connection/query. **Encoding:** default `pcm_s16le`; also `pcm_mulaw`. Use same sample rate as capture (e.g. 16000 or 44100) to avoid resampling errors.
- **Turn detection:** Parameters like `end_of_turn_confidence_threshold`, `min_end_of_turn_silence_when_confident` (e.g. 400ms), `max_turn_silence` help with conversational endpointing; align with Story 3.3 turn-taking.
- **Latency:** API advertises ~300ms for immutable transcripts; fits within NFR-001 STT segment target.
- **Auth:** API key in header or temporary token; use server-side only. Store in env (e.g. `ASSEMBLYAI_API_KEY`), never in client bundle.

### Project context reference

- **Epic 3:** Live Voice Conversation – STT, TTS, Claude, turn-taking, session state, conversation UI. [Source: docs/planning-artifacts/epics.md#Epic 3]
- **Story order:** 3.1 (STT) → 3.2 (TTS) → 3.3 (Claude + turn-taking) → 3.4 (session state + UI). This story only delivers real-time transcript; no LLM or TTS in scope.
- **Session flow:** User has completed 2.1 (mic) and 2.2 (speaker); they start a session. Backend creates session (Session Manager); frontend opens WebSocket to voice pipeline; pipeline receives audio, runs STT (this story), then later 3.2/3.3 consume transcript.

### References

- [Source: docs/planning-artifacts/epics.md#Story 3.1: Real-Time Speech-to-Text (AssemblyAI)] – User story and AC
- [Source: docs/planning-artifacts/prd-discourser-ai-2026-01-04.md#FR-005, NFR-001, NFR-008, NFR-013] – FR and NFRs
- [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Component 3, 5, Integration Architecture, NFR-001] – Voice pipeline, AssemblyAI adapter, WebSocket, latency
- [Source: docs/implementation-artifacts/2-1-microphone-setup-permissions.md] – Reuse MediaStream and error patterns

## Dev Agent Record

### Agent Model Used

(To be filled by dev agent)

### Debug Log References

### Completion Notes List

- Task 1: AssemblyAI v3 adapter (providers/voice-pipeline/assemblyai-adapter.ts), custom server (server.ts) with WebSocket at /ws/voice-session, bridge (services/voice-pipeline/voice-session-bridge.ts). Frontend: lib/voice-pipeline/capturePCM.ts (PCM 16kHz from MediaStream), useSTT hook, LiveTranscription on audio-setup page. Reused MediaStream from 2.1; no duplicate getUserMedia.
- Task 2: Adapter maps errors to user-safe messages; malformed Turn messages ignored (no crash). Retry with exponential backoff (1s, 2s, 4s) when AssemblyAI connection fails.
- Task 3: AssemblyAI Turn messages include end_of_turn; transcript_updated/transcript_final events exposed. NFR-001 latency instrumentation (p50/p95) deferred to Story 3.3.
- Task 4: WebSocket contract transcript_updated, transcript_final; LiveTranscription on audio-setup page shows live transcript. Run voice server with `pnpm dev:voice`; set ASSEMBLYAI_API_KEY in env.

### File List

- providers/voice-pipeline/assemblyai-adapter.ts (new)
- providers/voice-pipeline/__tests__/assemblyai-adapter.test.ts (new)
- services/voice-pipeline/voice-session-bridge.ts (new)
- server.ts (new)
- lib/voice-pipeline/capturePCM.ts (new)
- lib/voice-pipeline/useSTT.ts (new)
- components/voice-pipeline/LiveTranscription.tsx (new)
- components/audio-setup/MicrophoneSetup.tsx (modified – added LiveTranscription)
- package.json (modified – ws, tsx, dev:voice script)
- docs/implementation-artifacts/sprint-status.yaml (modified – 3-1 in-progress → review)
