# Story 2.2: Speaker/Volume Test

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user about to start a conversation,
I want to hear a test clip and adjust my volume,
So that I know I will hear the AI interviewer clearly.

## Acceptance Criteria

1. **Given** I have completed microphone setup, **when** I am on the speaker test step, **then** a test audio clip plays when I request it.
2. **Given** the test audio is playing, **when** I use the volume slider, **then** playback volume adjusts accordingly.
3. **Given** I want to verify again, **when** I choose to replay, **then** I can replay the test audio.
4. **Given** I am satisfied with the output, **when** I confirm, **then** I can proceed (Quick Start: to brief config; MyQueue: to scenario/settings) (FR4).

## Tasks / Subtasks

- [x] Task 1 (AC: #1) – Play test audio on request
  - [x] Provide a "Play test" (or equivalent) control that triggers playback of a test clip
  - [x] Use HTML5 Audio or Web Audio API; test clip can be a static asset (e.g. `public/` or bundled)
  - [x] Ensure playback starts in a user gesture context to satisfy browser autoplay policies
- [x] Task 2 (AC: #2) – Volume slider controls playback volume
  - [x] Render a volume slider (range input or shadcn Slider) bound to playback volume
  - [x] Use `HTMLAudioElement.volume` (0–1) or Web Audio API GainNode so slider adjusts output level
  - [x] Slider should affect only the test clip (or global output for this step); persist or reset as per UX
- [x] Task 3 (AC: #3) – Replay test audio
  - [x] Provide a "Replay" (or "Play again") control that restarts the test clip
  - [x] Replay uses same volume as current slider setting
- [x] Task 4 (AC: #4) – Confirm and proceed
  - [x] "Confirm" / "Continue" enabled after user has had opportunity to hear and adjust volume
  - [x] Navigate or emit event to transition: Quick Start → brief config; MyQueue → scenario/settings (routing per Story 2.3 / 2.4)

## Dev Notes

- **FR4 (PRD):** Speaker/volume test: system plays test audio and provides volume slider; user verifies speaker output before conversation starts.
- **NFR-004:** First-time success for 90%+ users; setup must be clear and work on first try.
- **NFR-007:** Chrome, Safari, Firefox, Edge (latest 2). Use standard HTML5 Audio or Web Audio API; respect autoplay policies (user gesture).
- **NFR-009:** No external instructions; in-app guidance only. Copy and UI must be self-explanatory.

### Architecture compliance

- **Frontend Module:** Play AI voice responses (Web Audio API); Handle audio setup and permissions. Speaker test is part of audio setup. [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Component 1: Frontend Module]
- **Stack:** Next.js 16, React 19, TypeScript. Styling: Tailwind CSS. UI: shadcn/ui. [Source: same]
- **Component structure:** Place speaker-test under same feature area as microphone setup (e.g. `components/audio-setup`, `app/audio-setup/speaker-test`). [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Development Architecture]
- **Naming:** Files kebab-case, components PascalCase, functions camelCase. [Source: same]
- **FR-014 (Audio Playback):** Architecture notes HTML5 audio, presigned URLs for session replay. For *setup* test clip, a static file or inline asset is sufficient; no backend required. [Source: same, FR table]

### Technical requirements

- **Autoplay:** Browsers require user gesture to start audio. Trigger playback from a button click (e.g. "Play test"), not on page load.
- **Test clip:** Use a short, neutral test tone or voice sample. Store in `public/` (e.g. `public/audio/speaker-test.mp3`) or equivalent; ensure format supported across target browsers (MP3 and/or WAV).
- **Volume:** `HTMLAudioElement.volume` (0–1) is sufficient for this story. If using Web Audio API for consistency with later TTS playback, use GainNode; document choice in code.
- **No backend required** for speaker test: static asset + client-side playback and volume control only. No new API routes for this story.

### File structure requirements

- Reuse or extend `app/audio-setup/speaker-test/page.tsx` (currently a placeholder). Add components under `components/audio-setup/` (e.g. `SpeakerTest.tsx`, volume control) aligned with existing `MicrophoneSetup` and layout.
- Reuse UI primitives from `components/ui` (Slider, Button) where applicable. Keep routing consistent with Story 2.1 (link from mic setup to speaker test, then to config or MyQueue per path).

### Testing requirements

- **Interim UI context:** Same as Story 2.1—minimal unit and E2E to unblock Stories 3.x. Expand coverage later if needed.
- **Unit:** Logic that maps play/pause/replay and volume slider to correct state; optional: test clip URL/load handling.
- **Integration:** Mock `HTMLAudioElement` or Web Audio API if needed; assert play/replay and volume updates. Keep minimal.
- **E2E (Playwright):** Open speaker-test page, click play, assert playback (or at least no error); adjust volume slider; replay; confirm "Continue" or equivalent is enabled and navigation proceeds. Prefer real audio or muted autoplay where supported.

### Project structure notes

- Story 2.1 established `app/audio-setup/`, `app/audio-setup/speaker-test/`, `components/audio-setup/`. Add only what’s needed for play + volume + replay + proceed; do not duplicate mic setup logic.
- Next step after confirm: Quick Start → brief config (Story 2.3); MyQueue → scenario/settings (Story 2.4). Routing can be stubbed or implemented to the next screen; document in completion notes.

### Previous story intelligence (2.1)

- **2.1 completion:** MicrophoneSetup, useMicrophone, AudioLevelWaveform, mapGetUserMediaError; `app/audio-setup` and `app/audio-setup/speaker-test` pages exist. Speaker-test page is currently a placeholder.
- **Patterns to follow:** Same stack (Next.js, Tailwind, shadcn); same feature folder `components/audio-setup`; E2E in `e2e/` (e.g. `audio-setup.spec.ts` can be extended or add `speaker-test.spec.ts`); unit tests in `__tests__` next to components or under `lib/`.
- **Files created in 2.1:** `MicrophoneSetup.tsx`, `AudioLevelWaveform.tsx`, `useMicrophone.ts`, `mapGetUserMediaError.ts`, `app/audio-setup/page.tsx`, `app/audio-setup/speaker-test/page.tsx` (placeholder). Do not remove 2.1 behavior; add speaker-test implementation and link "Continue" from mic setup to speaker test if not already done.

### References

- [Source: docs/planning-artifacts/epics.md#Story 2.2: Speaker/Volume Test] – User story and AC
- [Source: docs/planning-artifacts/prd-discourser-ai-2026-01-04.md#FR-004: Speaker/Volume Test] – FR and acceptance criteria
- [Source: docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md#Component 1: Frontend Module, #Technology Stack, #Development Architecture] – Stack, APIs, structure
- [Source: docs/implementation-artifacts/2-1-microphone-setup-permissions.md] – Previous story; file list and patterns

## Dev Agent Record

### Agent Model Used

{{agent_model_name_version}}

### Debug Log References

### Completion Notes List

- SpeakerTest component: Play test button triggers HTML5 `<audio>` playback (user gesture); volume slider bound to `HTMLAudioElement.volume` (0–1); Replay restarts clip at current volume; Continue enabled only after user has played (hasInteracted). Test clip path: `/audio/speaker-test.mp3` (add file to `public/audio/`; on error show hint). Confirm navigates to `/` (Quick Start stub; Story 2.3/2.4 will refine).
- Unit tests: SpeakerTest.test.tsx — play, volume slider, replay, confirm disabled until played, onConfirm on Continue. Mock `HTMLMediaElement.prototype.play`; scoped queries via `data-testid="speaker-test"` and cleanup.
- E2E: audio-setup.spec.ts extended — speaker-test page: Play enables Continue; volume slider present; Continue navigates to home.

### File List

- components/audio-setup/SpeakerTest.tsx (new)
- components/audio-setup/__tests__/SpeakerTest.test.tsx (new)
- app/audio-setup/speaker-test/page.tsx (modified)
- public/audio/.gitkeep (new)
- e2e/audio-setup.spec.ts (modified)
- docs/implementation-artifacts/sprint-status.yaml (modified)
- docs/implementation-artifacts/2-2-speaker-volume-test.md (modified)
