---
stepsCompleted: [step-01-validate-prerequisites, step-02-design-epics, step-03-create-stories, step-04-final-validation]
inputDocuments:
  - docs/planning-artifacts/prd-discourser-ai-2026-01-04.md
  - docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md
  - docs/planning-artifacts/product-brief-discourser-ai-2026-01-03.md
---

# discourser.ai - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for discourser.ai, decomposing the requirements from the PRD, Product Brief, and Architecture into implementable stories.

## Requirements Inventory

### Functional Requirements

FR1: User Onboarding - New users complete a 4-screen onboarding flow (name/purpose, self-assessment level, time availability, optional knowledge source). Complete in under 2 minutes; land on Dashboard with "Dive Right In" / "See the Setup First" choice.

FR2: User Authentication - Users can create accounts and authenticate via email/password or OAuth (Google). Sessions persist across browser sessions; user can log out. No payment/subscription in V1.

FR3: Microphone Setup & Permissions - System requests microphone permission, tests input, provides visual waveform feedback. User cannot proceed without working microphone; clear errors if denied or no mic.

FR4: Speaker/Volume Test - System plays test audio and provides volume slider. User verifies speaker output before conversation starts.

FR5: Real-Time Speech-to-Text - User speech captured in real-time and converted to text via AssemblyAI real-time API. Handles background noise; transcription errors don't crash session.

FR6: Text-to-Speech Output - AI interviewer responses converted to natural speech via Google Chirp 3 HD. User can adjust volume; no cut-off or stutter.

FR7: Claude-Powered Conversation Logic - AI uses Claude LLM to conduct realistic interview: ask questions, follow up, adapt, maintain persona. Session covers 4-6 questions in 10-15 minutes.

FR8: Turn-Taking Management - System detects end of user utterance; AI responds within 2 seconds. No premature interruptions. Status indicator shows "They're speaking" / "It's your turn."

FR9: Session State Management - Flow through intro → active → wrap-up. User can end early. Session data (audio, transcript, metadata) saved; no crashes or data loss on state transitions.

FR10: Two User Paths (Quick Start / MyQueue) - Dashboard offers "Dive Right In" (quick path) or "See the Setup First" (MyQueue browse scenarios). Both paths lead to same conversation experience.

FR11: Configurable Difficulty Settings - Four attributes (Conversation Flow, Question Complexity, Discourse Tone, Response Pacing), each Beginner/Intermediate/Advanced. Smart defaults from onboarding self-assessment.

FR12: Conversation Interface - Video panel with AI interviewer, status indicator, elapsed timer, studio controls (end session, volume). Clean, non-distracting.

FR13: Post-Session Feedback - After session, AI generates "Grounded" (strengths) and "To Sharpen" (improvements) plus session metadata. Feedback in <30s; specific to user performance.

FR14: Audio Playback - User can listen to full session recording with play/pause, seek, volume. Available immediately after session.

FR15: Session History - All completed sessions saved; user can view list (date, duration, difficulty), access feedback and playback. Persists across logins.

### NonFunctional Requirements

NFR1: Performance - Voice pipeline latency under 2 seconds (95th percentile, VAD end-of-speech to first AI audio byte).

NFR2: Performance - Feedback begins streaming within 5 seconds, complete within 30 seconds for 90% of sessions.

NFR3: Reliability - Zero crashes during conversation; session state persists on refresh; graceful handling of API failures.

NFR4: Reliability - First-time success for 90%+ of users (no troubleshooting/refresh/support required).

NFR5: Security - User data privacy: consent for recording, privacy policy before signup, delete/export data (GDPR/CCPA).

NFR6: Security - Authentication: passwords hashed (bcrypt), OAuth tokens secured, HTTPS, session expiry, no credentials in logs.

NFR7: Compatibility - Chrome, Safari, Firefox, Edge (latest 2 versions); graceful degradation or clear error on unsupported.

NFR8: Usability - Audio quality clear both directions; STT WER <15% for clear speech; moderate background noise tolerated.

NFR9: Usability - No instructions required; first session completable with in-app guidance only; self-explanatory settings and error recovery.

NFR10: Scalability - Support 15-20 concurrent beta users without degradation; 100+ sessions stored without slowdown.

NFR11: Maintainability - TypeScript strict mode, Prettier, JSDoc on key functions, no critical lint errors; architecture extensible for V1.5+.

NFR12: Cost Control - API costs within $3,000 total through V1 launch; daily alerts at $50/day; session-level tracking; warnings at 50/75/90% budget.

NFR13: Reliability - Graceful degradation: timeouts (5s STT, 10s Claude, 5s TTS), user-friendly errors, clean session end on API failure, retry with backoff.

### Additional Requirements

- **Architecture - Stack**: Next.js 16 (frontend + API Routes), Supabase (auth, PostgreSQL, storage), Vercel deployment. WebSocket voice server for real-time pipeline.
- **Architecture - Voice pipeline**: Event-driven; AssemblyAI WebSocket STT, Claude API LLM, Google TTS streaming; sub-2s latency target.
- **Architecture - API contracts**: REST /api/v1 for auth, user profile, sessions, feedback; WebSocket for voice stream; versioning locked for beta.
- **Architecture - Data**: Relational model Users → Sessions → Conversations → Messages; JSONB for session metadata; RLS for privacy.
- **Architecture - Resilience**: Timeouts, retry with exponential backoff, circuit breaker for external APIs; cost tracking per API call.
- **Architecture - Monitoring**: Vercel Analytics, Sentry, custom voice pipeline latency instrumentation, API cost dashboard/cron.
- **Product Brief - Value**: Judgment-free, on-demand practice; feedback loop (Grounded / To Sharpen) must feel specific and actionable.
- **Product Brief - Users**: Primary segments (new grads, mid-career, experienced) and self-assessment level drive smart defaults and difficulty options.

### FR Coverage Map

FR1: Epic 1 - User Onboarding
FR2: Epic 1 - User Authentication
FR3: Epic 2 - Microphone Setup & Permissions
FR4: Epic 2 - Speaker/Volume Test
FR5: Epic 3 - Real-Time Speech-to-Text
FR6: Epic 3 - Text-to-Speech Output
FR7: Epic 3 - Claude-Powered Conversation Logic
FR8: Epic 3 - Turn-Taking Management
FR9: Epic 3 - Session State Management
FR10: Epic 2 - Two User Paths (Quick Start / MyQueue)
FR11: Epic 2 - Configurable Difficulty Settings
FR12: Epic 3 - Conversation Interface
FR13: Epic 4 - Post-Session Feedback
FR14: Epic 4 - Audio Playback
FR15: Epic 4 - Session History

## Epic List

### Epic 1: Account & Onboarding
User can sign up, log in, complete onboarding, and land on the dashboard with "Dive Right In" / "See the Setup First" choice.
**FRs covered:** FR1, FR2

### Epic 2: Session Setup & Readiness
User can verify mic and speaker, choose Quick Start or MyQueue, and set difficulty—ready to start a session.
**FRs covered:** FR3, FR4, FR10, FR11

### Epic 3: Live Voice Conversation
User can have a real-time voice conversation with the AI (STT, TTS, Claude, turn-taking, session state, conversation UI).
**FRs covered:** FR5, FR6, FR7, FR8, FR9, FR12

### Epic 4: Review & Progress
User can get post-session feedback ("Grounded" / "To Sharpen"), replay session audio, and view session history.
**FRs covered:** FR13, FR14, FR15

---

## Epic 1: Account & Onboarding

User can sign up, log in, complete onboarding, and land on the dashboard with "Dive Right In" / "See the Setup First" choice.

### Story 1.1: User Registration (Email/Password)

As a new user,
I want to create an account with my email and password,
So that I can save my preferences and return to my practice sessions.

**Acceptance Criteria:**

**Given** I am on the sign-up page,
**When** I enter a valid email and password and submit,
**Then** an account is created and I am signed in,
**And** my session persists across browser sessions.

**Given** I submit with an invalid or duplicate email,
**When** validation runs,
**Then** I see a clear error message and can correct my input.

**Given** I am signing up,
**When** I am shown the privacy policy,
**Then** I can access it before completing signup (NFR-005).

### Story 1.2: User Login & Logout

As a returning user,
I want to sign in with email/password or Google OAuth and log out when done,
So that I can access my account securely and end my session.

**Acceptance Criteria:**

**Given** I have an account,
**When** I sign in with correct email and password,
**Then** I am authenticated and my session persists across browser sessions.

**Given** I am on the login page,
**When** I choose "Sign in with Google",
**Then** I can complete OAuth and am signed in (Google recommended).

**Given** I am signed in,
**When** I choose to log out,
**Then** my session ends and I am returned to the login/landing experience.

**Given** authentication is in use,
**When** credentials are stored or transmitted,
**Then** passwords are hashed (e.g. bcrypt), OAuth tokens are secured, and HTTPS is used (NFR-006).

### Story 1.3: Onboarding Flow

As a new user,
I want to complete a short onboarding flow (name, purpose, level, time, optional knowledge),
So that my experience is personalized and I can start practicing quickly.

**Acceptance Criteria:**

**Given** I am a new or first-time user,
**When** I go through onboarding,
**Then** I see 4 screens: (1) name and purpose, (2) self-assessment level, (3) time availability, (4) optional knowledge source connection.

**Given** I am on the optional knowledge source screen,
**When** I choose to skip it,
**Then** I can skip and continue; this step is non-functional in V1.

**Given** I complete onboarding,
**When** I submit the final step,
**Then** my preferences are saved and I can finish in under 2 minutes.

**Given** I complete onboarding,
**When** I finish,
**Then** I land on the Dashboard with "Dive Right In" / "See the Setup First" choice (Story 1.4).

### Story 1.4: Dashboard Landing

As a user who has completed onboarding,
I want to see the dashboard with "Dive Right In" and "See the Setup First" options,
So that I can choose how to start my next practice session.

**Acceptance Criteria:**

**Given** I have completed onboarding,
**When** I land on the Dashboard,
**Then** I see both options clearly: "Dive Right In" (Quick Start) and "See the Setup First" (MyQueue).

**Given** I choose "Dive Right In",
**When** I proceed,
**Then** I am taken toward the Quick Start path (audio setup and brief config next).

**Given** I choose "See the Setup First",
**When** I proceed,
**Then** I am taken toward the MyQueue path (browse scenarios, then audio setup).

**Given** I am on the Dashboard,
**When** I view it,
**Then** the interface is self-explanatory without external instructions (NFR-009).

---

## Epic 2: Session Setup & Readiness

User can verify mic and speaker, choose Quick Start or MyQueue, and set difficulty—ready to start a session.

### Story 2.1: Microphone Setup & Permissions

As a user about to start a conversation,
I want the system to request microphone permission and show me that my audio is being captured,
So that I know my voice will be heard before the session starts.

**Acceptance Criteria:**

**Given** I am on the audio setup step,
**When** the system requests microphone access,
**Then** the browser permission prompt is shown (or existing permission is used).

**Given** I have granted microphone access,
**When** I speak,
**Then** a visual waveform displays and I see real-time audio level feedback.

**Given** I have not granted permission or no microphone is detected,
**When** I attempt to proceed,
**Then** I see clear error messaging and cannot proceed to the conversation (FR3).

**Given** my microphone is working,
**When** I confirm,
**Then** I can proceed to speaker test (Story 2.2).

### Story 2.2: Speaker/Volume Test

As a user about to start a conversation,
I want to hear a test clip and adjust my volume,
So that I know I will hear the AI interviewer clearly.

**Acceptance Criteria:**

**Given** I have completed microphone setup,
**When** I am on the speaker test step,
**Then** a test audio clip plays when I request it.

**Given** the test audio is playing,
**When** I use the volume slider,
**Then** playback volume adjusts accordingly.

**Given** I want to verify again,
**When** I choose to replay,
**Then** I can replay the test audio.

**Given** I am satisfied with the output,
**When** I confirm,
**Then** I can proceed (Quick Start: to brief config; MyQueue: to scenario/settings) (FR4).

### Story 2.3: Quick Start Path (Dive Right In)

As a user who chose "Dive Right In",
I want to go through audio setup and a brief config with smart defaults,
So that I can start a conversation quickly without browsing scenarios.

**Acceptance Criteria:**

**Given** I chose "Dive Right In" on the Dashboard,
**When** I proceed,
**Then** I go directly to audio setup (Stories 2.1, 2.2).

**Given** I have completed audio setup,
**When** I am on the brief config step,
**Then** I see attribute configuration (Conversation Flow, Question Complexity, Discourse Tone, Response Pacing) each with Beginner/Intermediate/Advanced.

**Given** I completed onboarding with a self-assessment level,
**When** I see the config,
**Then** smart defaults are applied based on that self-assessment (FR11).

**Given** I want to change a setting,
**When** I select a different level for an attribute,
**Then** I can override individual attributes.

**Given** I am ready,
**When** I choose to start,
**Then** I see the pre-launch screen (scenario and studio controls) and can start the conversation (FR10).

### Story 2.4: MyQueue Path & Difficulty Settings (See the Setup First)

As a user who chose "See the Setup First",
I want to browse scenario details and adjust settings before starting,
So that I know what I'll practice and can tune difficulty.

**Acceptance Criteria:**

**Given** I chose "See the Setup First" on the Dashboard,
**When** I proceed,
**Then** I see a three-column interface: queue list (left), scenario detail (center), settings (right).

**Given** I am on the MyQueue view,
**When** I select a scenario,
**Then** I see description, sample questions, and topics covered.

**Given** I am on the settings panel,
**When** I adjust difficulty,
**Then** I can set Beginner/Intermediate/Advanced for each of the four attributes (Conversation Flow, Question Complexity, Discourse Tone, Response Pacing).

**Given** I completed onboarding,
**When** I first see settings,
**Then** smart defaults are applied from my self-assessment (FR11).

**Given** I am ready to start,
**When** I choose "Start Discoursing",
**Then** I am taken to audio setup, then into the conversation (FR10).

**Given** I start from either path,
**When** I enter the conversation,
**Then** the difficulty settings affect AI interviewer behavior (FR11).

---

## Epic 3: Live Voice Conversation

User can have a real-time voice conversation with the AI (STT, TTS, Claude, turn-taking, session state, conversation UI).

### Story 3.1: Real-Time Speech-to-Text (AssemblyAI)

As a user in a conversation,
I want my speech captured and transcribed in real time via AssemblyAI,
So that the AI can understand and respond to what I say.

**Acceptance Criteria:**

**Given** I have completed audio setup and started a session,
**When** I speak,
**Then** my audio streams to AssemblyAI in real time and transcription is available for the conversation context (FR5).

**Given** I am speaking in a quiet environment with clear speech,
**When** transcription runs,
**Then** accuracy is sufficient for the AI to maintain coherent conversation context.

**Given** there is moderate background noise,
**When** I speak,
**Then** the system handles it gracefully and does not crash (FR5).

**Given** a transcription error occurs,
**When** the pipeline processes it,
**Then** the session does not crash (FR5).

**Given** the voice pipeline is active,
**When** my utterance ends and the AI responds,
**Then** end-to-end latency from my end-of-speech to first AI audio byte is under 2 seconds for 95% of turns (NFR-001).

### Story 3.2: Text-to-Speech Output (Google Chirp 3 HD)

As a user in a conversation,
I want the AI interviewer’s responses played as natural speech via Google Chirp 3 HD,
So that it feels like talking to a person.

**Acceptance Criteria:**

**Given** the AI has generated a response,
**When** it is played to me,
**Then** the voice sounds natural (not robotic) and is clearly intelligible (FR6).

**Given** the AI is speaking,
**When** I adjust volume,
**Then** playback volume changes and audio does not cut off or stutter (FR6).

**Given** TTS is in the voice pipeline,
**When** the AI responds after I finish speaking,
**Then** the full pipeline (STT → LLM → TTS) completes within the &lt;2s latency target where applicable (NFR-001).

### Story 3.3: Claude Conversation Logic & Turn-Taking

As a user in a conversation,
I want the AI to ask relevant questions, follow up on my answers, and take turns naturally,
So that the interview feels realistic and useful.

**Acceptance Criteria:**

**Given** I am in an active conversation,
**When** the AI speaks,
**Then** it asks relevant interview questions and provides contextual follow-ups based on my answers (FR7).

**Given** I am in a session,
**When** the AI is in role,
**Then** it maintains a consistent interviewer persona and the conversation feels coherent (remembers earlier context) (FR7).

**Given** a typical 10–15 minute session,
**When** the conversation runs,
**Then** it covers 4–6 questions in that time (FR7).

**Given** I have finished speaking (end of utterance),
**When** the system detects it,
**Then** the AI response begins within 2 seconds and I am not interrupted while still speaking (FR8).

**Given** I am in the conversation,
**When** either party is speaking,
**Then** a status indicator shows "They're speaking" or "It's your turn" (FR8).

### Story 3.4: Session State & Conversation Interface

As a user in a conversation,
I want clear session flow (intro → active → wrap-up), controls to end early, and a clean interface,
So that I know where I am and can exit safely.

**Acceptance Criteria:**

**Given** I start a conversation,
**When** the session runs,
**Then** it progresses through intro (AI introduces) → active (Q&A) → wrap-up (AI concludes) (FR9).

**Given** I want to stop early,
**When** I use the "End Session" control,
**Then** the session ends cleanly and session data (audio, transcript, metadata) is saved (FR9).

**Given** I am in the conversation,
**When** I view the interface,
**Then** I see a video panel with the AI interviewer, status indicator, elapsed time timer, and studio controls (end session, volume) (FR12).

**Given** state transitions occur (e.g. intro → active, or user ends session),
**When** they complete,
**Then** there are no crashes or data loss (FR9, NFR-003).

**Given** I am in the conversation,
**When** I look at the UI,
**Then** it is clean and non-distracting (FR12).

---

## Epic 4: Review & Progress

User can get post-session feedback ("Grounded" / "To Sharpen"), replay session audio, and view session history.

### Story 4.1: Post-Session Feedback ("Grounded" / "To Sharpen")

As a user who just finished a conversation,
I want AI-generated feedback with strengths and improvement areas plus session metadata,
So that I know what I did well and what to work on.

**Acceptance Criteria:**

**Given** I have ended a conversation session,
**When** I view the feedback screen,
**Then** feedback begins streaming (partial results visible) within 5 seconds and completes within 30 seconds for 90% of sessions (FR13, NFR-002).

**Given** feedback is generating,
**When** I am waiting,
**Then** a loading state shows progressive generation and I do not see timeout errors (FR13, NFR-002).

**Given** feedback has been generated,
**When** I read it,
**Then** I see a "Grounded" section with specific strengths and examples from my performance (FR13).

**Given** feedback has been generated,
**When** I read it,
**Then** I see a "To Sharpen" section with actionable improvement suggestions (FR13).

**Given** feedback is displayed,
**When** I view it,
**Then** I see session metadata (duration, question count, difficulty level) (FR13).

**Given** my actual performance in the session,
**When** I read the feedback,
**Then** it is specific to what I said and did, not generic (FR13).

### Story 4.2: Audio Playback (Replay Session Recording)

As a user who has finished a session,
I want to listen to the full recording of my conversation,
So that I can self-assess how I sounded and what I said.

**Acceptance Criteria:**

**Given** I have completed a session,
**When** I want to review it,
**Then** the full session audio is available for playback (FR14).

**Given** I am playing the recording,
**When** I use the controls,
**Then** I can play/pause, seek, and adjust volume (FR14).

**Given** I am listening,
**When** the audio plays,
**Then** quality is clear and intelligible (FR14).

**Given** the session has just ended,
**When** I go to the session result or history,
**Then** playback is available immediately (no long processing wait) (FR14).

### Story 4.3: Session History (List, Feedback & Playback)

As a signed-in user,
I want to see a list of my past sessions and open feedback or playback for any of them,
So that I can track progress and review past practice.

**Acceptance Criteria:**

**Given** I have completed sessions while signed in,
**When** I view my history,
**Then** all completed sessions are listed and saved automatically (FR15).

**Given** I am on the session history list,
**When** I view it,
**Then** each session shows date, duration, and difficulty level (FR15).

**Given** I am viewing a session in history,
**When** I choose to open it,
**Then** I can access the feedback and audio playback for that session (FR15).

**Given** I sign out and sign back in later,
**When** I view session history,
**Then** my sessions persist and are still available (FR15).
