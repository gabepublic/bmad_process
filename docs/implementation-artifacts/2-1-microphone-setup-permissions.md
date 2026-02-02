# Story 2.1: Microphone Setup & Permissions

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user about to start a conversation,
I want the system to request microphone permission and show me that my audio is being captured,
so that I know my voice will be heard before the session starts.

## Acceptance Criteria

1. **Given** I am on the audio setup step, **when** the system requests microphone access, **then** the browser permission prompt is shown (or existing permission is used).
2. **Given** I have granted microphone access, **when** I speak, **then** a visual waveform displays and I see real-time audio level feedback.
3. **Given** I have not granted permission or no microphone is detected, **when** I attempt to proceed, **then** I see clear error messaging and cannot proceed to the conversation (FR3).
4. **Given** my microphone is working, **when** I confirm, **then** I can proceed to speaker test (Story 2.2).

## Tasks / Subtasks

- [x] Task 1 (AC: #1) – Request microphone permission
  - [x] Use `navigator.mediaDevices.getUserMedia({ audio: true })` in a user gesture context
  - [x] Handle permission state: granted, denied, prompt
  - [x] Persist or respect existing permission; show browser prompt only when needed
- [x] Task 2 (AC: #2) – Visual waveform and real-time level feedback
  - [x] Create or integrate audio level analyser (e.g. AnalyserNode + getByteFrequencyData or getByteTimeDomainData)
  - [x] Render waveform/level UI (canvas or SVG), update on animation frame
  - [x] Ensure feedback is real-time and responsive
- [x] Task 3 (AC: #3) – Error states and block progression
  - [x] Detect no microphone (no devices or permission denied)
  - [x] Show clear, user-friendly error copy and recovery steps (e.g. enable mic in browser/site settings)
  - [x] Disable or hide "Proceed" until microphone is working
- [x] Task 4 (AC: #4) – Proceed to speaker test
  - [x] "Confirm" / "Continue" only enabled when mic is working and user has acknowledged
  - [x] Navigate or emit event to transition to Story 2.2 (Speaker/Volume Test)

## Dev Notes

- **FR3 (PRD):** Microphone setup is mandatory; user cannot proceed to conversation without working microphone. Clear errors if denied or no mic.
- **NFR-004:** First-time success for 90%+ users; setup must succeed on first try for most. Clear errors and recovery steps.
- **NFR-007:** Chrome, Safari, Firefox, Edge (latest 2). Use standard `getUserMedia`; detect support and show graceful message on unsupported browsers.
- **NFR-009:** No external instructions; in-app guidance only. Copy and UI must be self-explanatory.

### Architecture compliance

- **Frontend Module (architecture):** Capture audio via **getUserMedia** (architecture doc also references MediaRecorder for later pipeline; for setup step, use `getUserMedia` for live level analysis). [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Component 1: Frontend Module]
- **Stack:** Next.js 16, React 19, TypeScript. Styling: Tailwind CSS (utility-first). UI: shadcn/ui. [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Technology Stack, #Component Structure]
- **Component structure:** `/components/ui` (primitives), `/components/forms`, `/components/layout`. Place audio-setup under a dedicated feature area (e.g. `components/audio-setup` or under a session-setup flow). [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Development Architecture]
- **Naming:** Files kebab-case, components PascalCase, functions camelCase. [Source: same]
- **Browser APIs:** Architecture explicitly calls out "Handle audio setup and permissions" and "getUserMedia, Web Audio API". Use Web Audio API for level/waveform (AudioContext, AnalyserNode). [Source: same, Frontend Module]

### Technical requirements

- **Permission:** Must be requested in a secure context (HTTPS or localhost) and ideally in response to user gesture (e.g. "Check microphone" button) to avoid auto-blocking in some browsers.
- **Error handling:** Map `getUserMedia` errors to user-facing messages: `NotAllowedError` (denied), `NotFoundError` (no mic), `NotReadableError` (in use elsewhere), etc.
- **No backend required** for this story: permission and level check are client-only. No new API routes or Supabase calls for mic setup step.

### File structure requirements

- New components for this story belong in app/ or under a clear feature path aligned with existing layout (e.g. `app/(session-setup)/...` or `components/session-setup/`). Create only what’s needed for mic permission + waveform + proceed; reuse existing UI primitives from `components/ui` where possible.

### Testing requirements

- **Interim UI context:** This story is interim UI to unblock and test Stories 3.1 (Real-Time Speech-to-Text) and 3.2 (Text-to-Speech Output). Develop **minimal** unit and E2E tests only so the team can move quickly to 3.1 and 3.2; expand coverage later if needed.
- **Unit:** Minimal: logic that maps `getUserMedia` errors to error types and copy; logic that enables "Proceed" when mic is working.
- **Integration:** Mock `navigator.mediaDevices.getUserMedia` to return a MediaStream or reject with specific errors; assert correct UI state and copy. Keep minimal.
- **E2E (Playwright):** Minimal: open audio setup, grant/deny permission, assert waveform when granted and errors when denied; assert "Proceed" only enabled when mic works. Prefer real mic or browser permission simulation. [Source: architecture – E2E with Playwright, browser compatibility]

### Project structure notes

- Project root: Next.js app with `app/`, `components/`. Align new audio-setup components with existing conventions; no new top-level folders unless already established for "session" or "setup" flows.

### References

- [Source: docs/planning-artifacts/epics.md#Story 2.1: Microphone Setup & Permissions] – User story and AC
- [Source: docs/planning-artifacts/prd-discourser-ai-2026-01-04.md#FR-003: Microphone Setup & Permissions] – FR and acceptance criteria
- [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Component 1: Frontend Module, #Technology Stack, #Development Architecture] – Stack, APIs, structure

## Dev Agent Record

### Agent Model Used

Not recorded.

### Debug Log References

### Completion Notes List

- DS 2.1 execution: Implementation was already present (MicrophoneSetup, useMicrophone, AudioLevelWaveform, mapGetUserMediaError, app/audio-setup page). Verified against AC 1–4; added E2E tests (e2e/audio-setup.spec.ts) for grant path (Proceed enabled after Check microphone) and deny path (error alert, Proceed disabled). Made AudioLevelWaveform resilient to invalid streams (try/catch around createMediaStreamSource) so E2E mock stream does not unmount the page. Unit tests (mapGetUserMediaError, MicrophoneSetup) and E2E (home, audio-setup) pass. Story marked complete and set to review.
- Code review (CR 2.1) fixes: Added app/page.tsx and tooling files to File List. Added mapGetUserMediaError tests for SecurityError, OverconstrainedError, AbortError, unknown DOMException. Used permissionState in MicrophoneSetup UI (granted/denied hints). Added MicrophoneSetup test for onProceed callback. Added minimal AudioLevelWaveform unit test. Filled Agent Model Used.

### File List

- app/page.tsx
- app/audio-setup/page.tsx
- app/audio-setup/speaker-test/page.tsx (existing)
- components/audio-setup/MicrophoneSetup.tsx
- components/audio-setup/AudioLevelWaveform.tsx
- components/audio-setup/useMicrophone.ts
- components/audio-setup/__tests__/MicrophoneSetup.test.tsx
- components/audio-setup/__tests__/AudioLevelWaveform.test.tsx
- lib/audio-setup/mapGetUserMediaError.ts
- lib/audio-setup/__tests__/mapGetUserMediaError.test.ts
- e2e/audio-setup.spec.ts (new)
- e2e/home.spec.ts
- package.json
- pnpm-lock.yaml
- playwright.config.ts
- vitest.config.ts
- vitest.setup.ts
- docs/implementation-artifacts/2-1-microphone-setup-permissions.md
- docs/implementation-artifacts/sprint-status.yaml

## Change Log

- 2026-01-31: Story 2.1 completed. E2E tests added (e2e/audio-setup.spec.ts); AudioLevelWaveform made resilient to invalid streams. All tasks marked complete; status set to review.
- 2026-01-31: Code review (CR 2.1) fixes applied: File List updated (app/page.tsx, tooling files, AudioLevelWaveform.test.tsx); mapGetUserMediaError tests for SecurityError, OverconstrainedError, AbortError, unknown DOMException; permissionState UX in MicrophoneSetup; onProceed test; AudioLevelWaveform unit test; Agent Model Used filled.
