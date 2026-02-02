# SM - Create Stories

Create Stories: 2.1, 3.1 and 3.2.

## Start SM to Create Story 2.1
- Invoke SM
```
/sm
```
- Response:
```
Bob · Scrum Master
Hi Gabe. I’m Bob, your Scrum Master. I’m here for sprint planning, story prep, retrospectives, course correction, and general agile support.
Menu
[MH] Redisplay Menu Help
[CH] Chat with the Agent about anything
[SP] Sprint Planning — Generate or update the record that sequences tasks for the dev agent
[CS] Context Story — Prepare a story with full context for the developer agent
[ER] Epic Retrospective — Review all work completed across an epic
[CC] Course Correction — Decide how to proceed when a major change is needed mid-implementation
[PM] Start Party Mode
[DA] Dismiss Agent
You can type /bmad-help anytime for guidance (e.g. /bmad-help where should I start with an idea I have that does XYZ).
Reply with a number (1–8), a command like MH/CH/SP/CS/ER/CC/PM/DA, or a short phrase that matches one of the options.
```
- Create Story
```
Context Story for Story 2-1
```
- Response:
```
Context Story for Story 2-1 is done, Gabe.
Story details
Story ID: 2.1
Story Key: 2-1-microphone-setup-permissions
File: docs/implementation-artifacts/2-1-microphone-setup-permissions.md
Status: ready-for-dev
What was done
Epic 2 set to in-progress in sprint-status.yaml.
Story file created with:
User story and BDD-style acceptance criteria from epics.
Tasks/subtasks for permission, waveform, errors, and “proceed” to Story 2.2.
Dev notes tied to FR3, NFR-004, NFR-007, NFR-009.
Architecture alignment: Next.js 16, React 19, Tailwind, shadcn/ui, getUserMedia, Web Audio API, component layout.
Technical requirements (secure context, user gesture, error mapping, client-only).
File structure and testing (unit, integration, E2E with Playwright).
References to epics, PRD, and architecture.
2-1-microphone-setup-permissions in sprint-status.yaml set to ready-for-dev.
Next steps
Review the story in docs/implementation-artifacts/2-1-microphone-setup-permissions.md.
Run the dev agent’s dev-story (or equivalent) for implementation.
Run code-review when the implementation is done (to move to review/done).
Optional: if Test Architect is installed, run /bmad:tea:automate after dev-story for guardrail tests.
Validation against the create-story checklist is optional; you can run it before dev-story if you want a quality check.
Anything else you want changed in this story or in sprint status?
```
- **NOTE:** the main GOAL of this development (at this branch) is Stories 3.1 & 3.2.
- However, we need a simple UI to test, hence include Story 2.1 that will be re-developed
  later with a better UI/UX. Therefore, we want to do minimal tests (unit and e2e) for 
  Story 2.1.
```
Add to "Testing requirements" that this story is an interim UI for testing stories 3.1 and 3.2 therefore we want to develop a very minimum unit and e2e tests so that we can start developing stories 3.1 and 3.2 quickly.
```
- Response:
```
Added
```

## Start SM to Create Story 3.1
- Invoke SM
```
/sm
```
- Create story 3.1
```
CS 3.1
```
- Response:
```
Context Story for 3.1 is created, Gabe.
Story details
Story ID: 3.1
Story key: 3-1-real-time-speech-to-text-assemblyai
File: docs/implementation-artifacts/3-1-real-time-speech-to-text-assemblyai.md
Status: ready-for-dev
What’s in the story
Epic 3 set to in-progress in sprint-status.yaml.
Discover_inputs: Epics (epics.md), architecture, and PRD loaded; Epic 3 and Story 3.1 pulled from epics.
Story content: User story and 5 AC from epics; 4 tasks with subtasks (stream to AssemblyAI, resilience, latency/turn detection, pipeline integration).
Dev context: Architecture alignment (Voice Pipeline, AssemblyAI adapter, WebSocket, NFR-001/NFR-008/NFR-013), tech requirements (AssemblyAI streaming, server-side key, audio format, errors), file layout, testing (unit/integration/E2E), and reuse of Story 2.1 (MediaStream, no second getUserMedia).
Latest tech: AssemblyAI v3 streaming (wss://streaming.assemblyai.com/v3/ws), sample_rate/encoding, turn params, ~300ms latency, auth server-side only.
Sprint status: 3-1-real-time-speech-to-text-assemblyai set to ready-for-dev in sprint-status.yaml.
Next steps
Review docs/implementation-artifacts/3-1-real-time-speech-to-text-assemblyai.md.
Run dev agent dev-story for 3.1 when ready.
After implementation, run code-review (can auto-mark done).
Optional: run validate-create-story for a quality pass; optional Test Architect /bmad:tea:automate after dev-story if installed.
The story is written so the developer can implement real-time STT (AssemblyAI) without redoing mic setup, with clear architecture, resilience, and latency constraints.
```

## Start SM to Create Story 3.2
- Invoke SM
```
/sm
```
- Create story 3.2
```
CS 3.2
```
- Response:
```
Context Story for 3.2 is done, Gabe.
Story details
Story ID: 3.2
Story key: 3-2-text-to-speech-output-google-chirp-3-hd
File: docs/implementation-artifacts/3-2-text-to-speech-output-google-chirp-3-hd.md
Status: ready-for-dev
What’s in the story
Story + AC from epics (FR6, NFR-001)
Tasks: Google Chirp 3 HD TTS integration, volume/playback, latency, pipeline integration
Architecture alignment: Voice Pipeline, Google TTS adapter, WebSocket, &lt;800ms TTS leg
Tech notes: Chirp 3 HD, streaming (StreamingSynthesize), auth, cost logging
Continuation from 3.1: WebSocket contract, pipeline order, latency targets
Latest tech: Chirp 3 HD voices, bidirectional streaming (preview), endpoint/auth
Sprint status
sprint-status.yaml: 3-2-text-to-speech-output-google-chirp-3-hd set to ready-for-dev
Next steps
Review the story in docs/implementation-artifacts/3-2-text-to-speech-output-google-chirp-3-hd.md
Run the dev agent’s dev-story for 3.2 when ready
Run code-review when implementation is done (will mark story done)
Optional: run validate-create-story for a quality check before dev-story
If you want to tweak the story or do another one, say which (e.g. “edit 3.2” or “CS 3.3”).
```
