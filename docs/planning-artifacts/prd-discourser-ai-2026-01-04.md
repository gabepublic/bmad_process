# Product Requirements Document: discourser.ai

**Date:** 2026-01-04
**Author:** willstreeter
**Version:** 1.0
**Project Type:** web-app
**Project Level:** 2
**Status:** Draft

---

## Document Overview

This Product Requirements Document (PRD) defines the functional and non-functional requirements for discourser.ai. It serves as the source of truth for what will be built and provides traceability from requirements through implementation.

**Related Documents:**
- Product Brief: `docs/planning-artifacts/product-brief-discourser-ai-2026-01-03.md`

---

## Executive Summary

Discourser.AI is a voice-first AI platform that lets users practice high-stakes conversations - like job interviews - by speaking with an AI that responds naturally in real-time. It's for job seekers, professionals, and anyone who wants to build confidence and skill in discourse situations where practice is hard to get. Unlike text-based prep tools or mock interviews that require scheduling with another person, Discourser provides on-demand, judgment-free practice that feels like a real conversation.

---

## Product Goals

### Business Objectives

**Phase 1 Objectives (V1 MVP - Now through Q2 2025):**

*Primary Goal: Validate that voice-first interview practice delivers real value*

- **Ship working MVP** - Functional voice conversation with feedback (April 2025)
- **Initial user testing** - 10-20 users complete at least one full session
- **Validate core value prop** - Users report it's more useful than alternatives they've tried
- **Identify critical friction** - Document top 5 usability issues blocking adoption

Success looks like: Users who try it want to use it again. They tell us it's better than practicing alone or with text tools. They can articulate what they got out of it.

**Phase 2 Objectives (V1.5 - Q3 2025):**

*Primary Goal: Achieve organic retention and early growth signals*

- **Retention** - 30% of users complete 3+ sessions
- **Organic referral** - 10% of new users come from referral
- **Expand scenarios** - 3-5 scenario types based on user demand
- **Prepare for monetization** - Identify which features users would pay for

**Phase 3 Objectives (V2 - Q4 2025+):**

*Primary Goal: Sustainable business model*

- **Revenue** - First paying customers (target: 100 subscribers)
- **B2B pipeline** - 3-5 conversations with career centers/bootcamps
- **Unit economics** - Understand cost per session, LTV potential

### Success Metrics

**Engagement Metrics (V1 Priority):**
- Session completion rate - Do users finish conversations they start?
- Return rate - Do users come back for a second session? Third?
- Time in conversation - Are they having real practice sessions (10-15 min) or abandoning early?
- Audio playback usage - Are they reviewing their performance?

**Quality Metrics:**
- Post-session satisfaction - "Was this helpful?" (1-5 scale)
- Comparison rating - "How does this compare to other prep methods you've tried?"
- NPS - Would you recommend this to a friend preparing for interviews?
- Qualitative feedback - What worked? What didn't?

**Growth Metrics (Phase 2+):**
- User acquisition - New signups per week
- Referral rate - % of users who refer others
- Conversion rate - Free to paid (when applicable)
- Churn rate - % of subscribers who cancel

---

## Functional Requirements

Functional Requirements (FRs) define **what** the system does - specific features and behaviors.

Each requirement includes:
- **ID**: Unique identifier (FR-001, FR-002, etc.)
- **Priority**: Must Have / Should Have / Could Have / Won't Have (MoSCoW)
- **Description**: What the system should do
- **Acceptance Criteria**: How to verify it's complete

---

### FR-001: User Onboarding

**Priority:** Must Have

**Description:**
New users must complete a 4-screen onboarding flow to personalize their experience. Screens collect: (1) Name and purpose, (2) Self-assessment level, (3) Time availability, (4) Optional knowledge source connection (skippable, non-functional in V1).

**Acceptance Criteria:**
- [ ] User can complete onboarding in under 2 minutes
- [ ] User can skip optional knowledge source screen
- [ ] User data is saved to preferences
- [ ] After onboarding, user lands on Dashboard with "Dive Right In" / "See the Setup First" choice

**Dependencies:** None

---

### FR-002: User Authentication

**Priority:** Must Have

**Description:**
Users can create accounts and authenticate using email/password or OAuth. No subscription/payment processing in V1.

**Acceptance Criteria:**
- [ ] User can sign up with email/password
- [ ] User can sign in with OAuth (Google recommended)
- [ ] User sessions persist across browser sessions
- [ ] User can log out
- [ ] No payment/subscription functionality

**Dependencies:** None

---

### FR-003: Microphone Setup & Permissions

**Priority:** Must Have

**Description:**
System must request microphone permissions, test microphone input, and provide visual feedback (waveform) to confirm audio capture is working before conversation starts.

**Acceptance Criteria:**
- [ ] System requests microphone permission via browser API
- [ ] Visual waveform displays when user speaks
- [ ] User can see real-time audio level feedback
- [ ] Clear error messaging if permission denied or no microphone detected
- [ ] User cannot proceed to conversation without working microphone

**Dependencies:** None

---

### FR-004: Speaker/Volume Test

**Priority:** Must Have

**Description:**
System plays a test audio clip and provides volume slider so user can verify speaker output before conversation starts.

**Acceptance Criteria:**
- [ ] Test audio plays when requested
- [ ] Volume slider adjusts playback volume
- [ ] User can replay test audio
- [ ] User can proceed once satisfied with audio output

**Dependencies:** None

---

### FR-005: Real-Time Speech-to-Text

**Priority:** Must Have

**Description:**
System captures user's spoken responses in real-time and converts to text using AssemblyAI real-time transcription API.

**Acceptance Criteria:**
- [ ] Audio streams to AssemblyAI in real-time
- [ ] Transcription accuracy is sufficient for conversation context
- [ ] System handles background noise gracefully
- [ ] Transcription errors don't crash session

**Dependencies:** FR-003 (Microphone Setup)

---

### FR-006: Text-to-Speech Output

**Priority:** Must Have

**Description:**
AI interviewer responses are converted to natural-sounding speech using Google Chirp 3 HD and played to user.

**Acceptance Criteria:**
- [ ] AI responses sound natural (not robotic)
- [ ] Speech is clearly intelligible
- [ ] User can adjust volume during conversation
- [ ] Audio playback doesn't cut off or stutter

**Dependencies:** FR-004 (Speaker Test)

---

### FR-007: Claude-Powered Conversation Logic

**Priority:** Must Have

**Description:**
AI interviewer uses Claude LLM to conduct realistic interview conversation: ask questions, provide follow-ups, adapt to user responses, maintain interviewer persona throughout 10-15 minute session.

**Acceptance Criteria:**
- [ ] AI asks relevant interview questions
- [ ] AI provides contextual follow-up questions based on user answers
- [ ] AI maintains consistent interviewer persona
- [ ] Conversation feels coherent (remembers earlier context)
- [ ] Session covers 4-6 questions in 10-15 minutes

**Dependencies:** FR-005 (STT), FR-006 (TTS)

---

### FR-008: Turn-Taking Management

**Priority:** Must Have

**Description:**
System detects when user has finished speaking (end of utterance) and when AI should respond, creating natural conversation flow without awkward pauses or interruptions.

**Acceptance Criteria:**
- [ ] System accurately detects end of user's response
- [ ] AI response begins within 2 seconds of user finishing
- [ ] No premature interruptions while user is speaking
- [ ] Status indicator shows "They're speaking" / "It's your turn"

**Dependencies:** FR-005 (STT), FR-006 (TTS)

---

### FR-009: Session State Management

**Priority:** Must Have

**Description:**
System manages conversation flow through three states: intro (AI introduces session), active conversation (Q&A exchange), wrap-up (AI concludes session). Session data persists if interrupted.

**Acceptance Criteria:**
- [ ] Session progresses through intro → active → wrap-up states
- [ ] User can end session early via "End Session" control
- [ ] Session data (audio, transcript, metadata) is saved
- [ ] No crashes or data loss during state transitions

**Dependencies:** FR-007 (Conversation Logic)

---

### FR-010: Two User Paths (Quick Start / MyQueue)

**Priority:** Must Have

**Description:**
After onboarding, users choose between "Dive Right In" (Quick Start with smart defaults) or "See the Setup First" (MyQueue to browse scenario details before starting).

**Acceptance Criteria:**
- [ ] Dashboard presents both path options clearly
- [ ] Quick Start: User goes directly to audio setup → brief config → conversation
- [ ] MyQueue: User sees scenario preview, can adjust settings, then proceeds to audio setup
- [ ] Both paths lead to same conversation experience

**Dependencies:** FR-001 (Onboarding)

---

### FR-011: Configurable Difficulty Settings

**Priority:** Must Have

**Description:**
Users can configure four difficulty attributes (Conversation Flow, Question Complexity, Discourse Tone, Response Pacing), each with three levels (Beginner, Intermediate, Advanced). Smart defaults based on user's self-assessment from onboarding.

**Acceptance Criteria:**
- [ ] User can select Beginner/Intermediate/Advanced for each of 4 attributes
- [ ] System applies smart defaults based on onboarding self-assessment
- [ ] User can override individual attributes
- [ ] Difficulty settings affect AI interviewer behavior

**Dependencies:** FR-001 (Onboarding), FR-007 (Conversation Logic)

---

### FR-012: Conversation Interface

**Priority:** Must Have

**Description:**
During conversation, user sees video panel with AI interviewer(s), status indicator showing turn state, elapsed time timer, and basic studio controls (end session, volume).

**Acceptance Criteria:**
- [ ] Video panel displays AI interviewer visual
- [ ] Status indicator shows "They're speaking" or "It's your turn"
- [ ] Timer displays elapsed session time
- [ ] Volume control adjusts AI voice volume
- [ ] "End Session" button available at all times
- [ ] Interface is clean and non-distracting during conversation

**Dependencies:** FR-006 (TTS), FR-008 (Turn-Taking)

---

### FR-013: Post-Session Feedback

**Priority:** Must Have

**Description:**
After conversation ends, AI generates feedback summary with two sections: "Grounded" (strengths) and "To Sharpen" (areas for improvement), plus session metadata (duration, questions answered, difficulty level).

**Acceptance Criteria:**
- [ ] Feedback generates in <30 seconds after session ends
- [ ] "Grounded" section highlights specific strengths with examples
- [ ] "To Sharpen" section provides actionable improvement suggestions
- [ ] Session metadata (duration, question count, difficulty) displayed
- [ ] Feedback is specific to user's actual performance (not generic)

**Dependencies:** FR-009 (Session State Management)

---

### FR-014: Audio Playback

**Priority:** Must Have

**Description:**
User can listen to full recording of their conversation session to self-assess performance.

**Acceptance Criteria:**
- [ ] Complete session audio is available for playback
- [ ] Playback controls: play/pause, seek, volume
- [ ] Audio quality is clear and intelligible
- [ ] Playback available immediately after session ends

**Dependencies:** FR-009 (Session State Management)

---

### FR-015: Session History

**Priority:** Must Have

**Description:**
System saves all completed sessions and allows user to view list of past sessions with ability to access feedback and audio playback.

**Acceptance Criteria:**
- [ ] All completed sessions are saved automatically
- [ ] User can view list of past sessions
- [ ] Each session shows: date, duration, difficulty level
- [ ] User can access feedback and audio playback from history
- [ ] Sessions persist across user logins

**Dependencies:** FR-002 (Authentication), FR-013 (Feedback), FR-014 (Audio Playback)

---

## Non-Functional Requirements

Non-Functional Requirements (NFRs) define **how** the system performs - quality attributes and constraints.

---

### NFR-001: Performance - Voice Pipeline Latency

**Priority:** Must Have

**Description:**
The complete voice pipeline must complete in under 2 seconds (perceived latency) to feel like natural conversation.

**Acceptance Criteria:**
- [ ] 95th percentile end-to-end latency < 2 seconds
- [ ] Measured from voice activity detection (VAD) end-of-speech to first audio byte of AI response
- [ ] No awkward dead air between user finishing and AI responding
- [ ] Latency measured and monitored during technical spike (Jan 11-24)

**Rationale:**
Make-or-break requirement. If latency exceeds 2s, the conversation feels broken and the entire value proposition fails.

---

### NFR-002: Performance - Feedback Generation Speed

**Priority:** Must Have

**Description:**
Post-session feedback must begin streaming within 5 seconds and complete within 30 seconds of conversation ending.

**Acceptance Criteria:**
- [ ] Feedback begins streaming (partial results visible) within 5 seconds
- [ ] Complete feedback displayed within 30 seconds for 90% of sessions
- [ ] Loading state shows progressive generation
- [ ] No timeout errors during feedback generation

**Rationale:**
Streaming creates perception of faster response. Users see progress immediately rather than waiting for complete result.

---

### NFR-003: Reliability - Zero Crashes During Conversation

**Priority:** Must Have

**Description:**
Active conversation sessions must not crash, freeze, or lose state. Session recovery mechanisms must handle edge cases gracefully.

**Acceptance Criteria:**
- [ ] Zero crashes during beta testing (15-20 users)
- [ ] Session state persists if browser refreshed
- [ ] Graceful error handling for API failures
- [ ] User never loses completed practice session data

**Rationale:**
A crashed session destroys user trust. Session state must be robust.

---

### NFR-004: Reliability - First-Time Success Rate

**Priority:** Must Have

**Description:**
System must work on first attempt for 90%+ of users without requiring troubleshooting, browser refresh, or support.

**Acceptance Criteria:**
- [ ] 90% of new users complete first session without errors
- [ ] Audio setup succeeds on first try for 90%+ of users
- [ ] Clear error messages guide users when issues occur

**Rationale:**
Users won't retry if first attempt fails. Must work immediately.

---

### NFR-005: Security - User Data Privacy

**Priority:** Must Have

**Description:**
User audio recordings and session data must be handled with clear privacy controls, compliant with GDPR (EU users) and CCPA (California users).

**Acceptance Criteria:**
- [ ] Clear consent obtained during onboarding for audio recording
- [ ] Privacy policy accessible before signup
- [ ] Users can delete their session data
- [ ] Users can export their data (GDPR right to portability)
- [ ] No sharing or selling of user audio/data

**Rationale:**
Legal compliance isn't optional. Users speaking about careers may share sensitive information.

---

### NFR-006: Security - Authentication Security

**Priority:** Must Have

**Description:**
User authentication must follow security best practices: passwords hashed, OAuth tokens secured, session management secure.

**Acceptance Criteria:**
- [ ] Passwords hashed using bcrypt or similar (never stored plaintext)
- [ ] OAuth tokens stored securely
- [ ] HTTPS enforced for all connections
- [ ] Session tokens expire appropriately
- [ ] No exposure of credentials in logs or errors

**Rationale:**
Standard security requirement for any authenticated web application.

---

### NFR-007: Compatibility - Browser Support

**Priority:** Must Have

**Description:**
System must work on Chrome, Safari, Firefox, and Edge browsers. 80% of users on Chrome/Safari is acceptable for V1.

**Acceptance Criteria:**
- [ ] Full functionality on Chrome (latest 2 versions)
- [ ] Full functionality on Safari (latest 2 versions)
- [ ] Full functionality on Firefox (latest 2 versions)
- [ ] Full functionality on Edge (latest 2 versions)
- [ ] Graceful degradation or clear error message on unsupported browsers
- [ ] Documented minimum browser requirements

**Rationale:**
Browser audio APIs vary. Testing across major browsers is essential. 80% on Chrome/Safari acceptable for V1 given resource constraints.

---

### NFR-008: Usability - Audio Quality

**Priority:** Must Have

**Description:**
Audio quality must be clear and intelligible in both directions. Speech-to-text accuracy must meet industry standards.

**Acceptance Criteria:**
- [ ] User can understand AI voice clearly
- [ ] STT word error rate (WER) < 15% for clear speech in quiet environment
- [ ] Moderate background noise doesn't prevent conversation
- [ ] Audio doesn't cut out, stutter, or distort
- [ ] AssemblyAI meeting advertised accuracy benchmarks

**Rationale:**
WER <15% is industry standard for good STT performance. AssemblyAI publishes benchmarks we can reference for validation.

---

### NFR-009: Usability - No Instructions Required

**Priority:** Must Have

**Description:**
New users should be able to complete their first session without needing external instructions, documentation, or help beyond the onboarding flow.

**Acceptance Criteria:**
- [ ] User can complete first session using only in-app guidance
- [ ] Settings are self-explanatory
- [ ] Error states provide clear recovery steps
- [ ] Beta users report "easy to use" without tutorial

**Rationale:**
Explicit quality bar from Product Brief. If users need external help, onboarding has failed.

---

### NFR-010: Scalability - Beta User Capacity

**Priority:** Must Have

**Description:**
System must support 15-20 concurrent beta users during beta phase (March 21 - April 11) without performance degradation.

**Acceptance Criteria:**
- [ ] Infrastructure can handle 20 simultaneous conversations
- [ ] API rate limits accommodate 20 active users
- [ ] Database can store 100+ sessions without slowdown
- [ ] No service degradation during peak beta usage

**Rationale:**
Right-sized for V1 validation phase. Not over-engineering for scale not yet needed.

---

### NFR-011: Maintainability - Code Quality

**Priority:** Should Have

**Description:**
Codebase should follow TypeScript best practices, be well-organized, and documented for future maintenance and iteration.

**Acceptance Criteria:**
- [ ] TypeScript strict mode enabled
- [ ] Consistent code formatting (Prettier)
- [ ] Key functions have JSDoc comments
- [ ] No critical linting errors
- [ ] Architecture allows for future extensibility (V1.5+ features)

**Rationale:**
Solo founder context - future Will needs to understand current Will's code. Foundation for V1.5+ iterations.

---

### NFR-012: Cost Control - API Budget

**Priority:** Must Have

**Description:**
API costs (AssemblyAI, Google TTS, Claude) must stay within $3,000 total budget through V1 launch (April 15, 2025).

**Acceptance Criteria:**
- [ ] Daily cost monitoring alerts at $50/day threshold
- [ ] Session-level cost tracking implemented
- [ ] Automatic warnings at 50%, 75%, 90% budget consumption
- [ ] Budget dashboard accessible to track spend
- [ ] Ability to pause new sessions if approaching budget limit

**Rationale:**
Real constraint from Product Brief. Budget overrun could force project shutdown before validation. Conservative spend target is $1,500-2,000, leaving $1,000-1,500 buffer.

---

### NFR-013: Reliability - Graceful Degradation

**Priority:** Should Have

**Description:**
If external APIs (AssemblyAI, Google TTS, Claude) experience degradation or failures, system should fail gracefully with clear user messaging rather than cryptic errors.

**Acceptance Criteria:**
- [ ] Timeout handling for all external API calls (Initial targets: 5s STT, 10s Claude, 5s TTS - to be validated during technical spike Jan 11-24)
- [ ] User-friendly error messages (not technical stack traces)
- [ ] Ability to end session cleanly if API fails mid-conversation
- [ ] Session state saved before failure when possible
- [ ] Retry logic for transient failures (3 retries with exponential backoff)

**Rationale:**
Dependent on 3 external APIs. One degraded service shouldn't create terrible UX. Clear error messaging maintains trust even when things break. Timeout values are starting points and will be tuned based on technical spike results.

---

## Epics

Epics are logical groupings of related functionality that will be broken down into user stories during sprint planning (Phase 4).

Each epic maps to multiple functional requirements and will generate 2-10 stories.

---

### EPIC-001: User Onboarding & Account Management

**Description:**
Enable new users to create accounts, complete onboarding, and authenticate for future sessions. This epic establishes user identity and captures initial preferences that inform the rest of the experience.

**Functional Requirements:**
- FR-001: User Onboarding
- FR-002: User Authentication

**Story Count Estimate:** 3-5 stories

**Priority:** Must Have

**Business Value:**
First touchpoint with users. Sets expectations, captures preferences, and enables personalization. Without this, no user data persistence or account-based features work.

---

### EPIC-002: Audio Setup & Session Configuration

**Description:**
Provide users with two paths to configure and start a practice session: "Dive Right In" (Quick Start) or "See the Setup First" (MyQueue). Ensure audio hardware works before conversation begins and allow difficulty customization.

**Functional Requirements:**
- FR-003: Microphone Setup & Permissions
- FR-004: Speaker/Volume Test
- FR-010: Two User Paths (Quick Start / MyQueue)
- FR-011: Configurable Difficulty Settings

**Story Count Estimate:** 4-6 stories

**Priority:** Must Have

**Business Value:**
Prevents users from starting conversations with broken audio (would destroy experience). Difficulty configuration ensures appropriate challenge level for beginner vs. advanced users. Two paths accommodate different user preferences (explorers vs. action-takers).

---

### EPIC-003: Voice Conversation Engine

**Description:**
The core product experience: real-time voice conversation with AI interviewer. Handles speech-to-text, LLM-powered conversation, text-to-speech, turn-taking, session state, and conversation interface. This is where users build verbal fluency under pressure.

**Functional Requirements:**
- FR-005: Real-Time Speech-to-Text
- FR-006: Text-to-Speech Output
- FR-007: Claude-Powered Conversation Logic
- FR-008: Turn-Taking Management
- FR-009: Session State Management
- FR-012: Conversation Interface

**Story Count Estimate:** 8-12 stories

**Priority:** Must Have

**Business Value:**
**This IS the product.** The entire value proposition lives here. If this doesn't work well, nothing else matters. Most technically complex epic - integrates 3 external APIs (AssemblyAI, Google TTS, Claude) into seamless conversation experience.

---

### EPIC-004: Post-Session Feedback & History

**Description:**
After conversation ends, provide AI-generated feedback on user's performance, allow audio playback for self-assessment, and persist all sessions for future review. Closes the learning loop from "practice" to "training."

**Functional Requirements:**
- FR-013: Post-Session Feedback
- FR-014: Audio Playback
- FR-015: Session History

**Story Count Estimate:** 4-6 stories

**Priority:** Must Have

**Business Value:**
Without feedback, Discourser is just practice (repetition). Feedback makes it training (repetition + signal). Audio playback enables self-assessment. Session history enables multi-session improvement tracking. This epic delivers on the third core user need: "Know if I'm improving."

---

## User Stories (High-Level)

Detailed user stories will be created during sprint planning (Phase 4). User stories follow the format: "As a [user type], I want [goal] so that [benefit]."

---

## User Personas

**Primary User Segments:**

### Persona 1: New Graduates & Early Career (18-25)

- Recent grads, bootcamp completers, entering workforce
- Little to no interview experience
- Highly price sensitive
- Digital natives, comfortable with AI/voice tech
- **Key need:** Learn what "good" looks like, overcome nervousness

### Persona 2: Mid-Career Professionals in Transition (25-45)

- 3-15 years experience, pursuing growth roles or career pivots
- Know what to say but stumble under pressure
- Busy schedules, need on-demand practice
- Willing to pay for quality tools
- **Key need:** Practice structuring stories (STAR method), level up skills

### Persona 3: Experienced Professionals & Career Changers (45-60+)

- Senior/executive roles or pivoting to new industries
- Haven't interviewed in years, rusty
- Need to be concise, adapt to modern interview styles
- Less price sensitive, value quality
- **Key need:** Shake off cobwebs, update to behavioral/video interview norms

---

## User Flows

### Flow 1: First-Time User → First Practice Session (Quick Start)

1. Sign up / authenticate
2. Complete 4-screen onboarding (name, self-assessment, time availability, skip knowledge sources)
3. Land on Dashboard → Choose "Dive Right In"
4. Audio setup (mic check, speaker test)
5. Brief difficulty configuration (smart defaults applied)
6. Press "Start Discoursing"
7. Have 10-15 minute voice conversation with AI
8. Receive post-session feedback
9. Listen to audio playback
10. Session saved to history

### Flow 2: Returning User → Practice Session (MyQueue)

1. Sign in
2. Dashboard → Choose "See the Setup First"
3. Browse scenario details in MyQueue
4. Adjust difficulty settings if desired
5. Proceed to audio setup
6. Start conversation
7. Receive feedback → Review playback → Session saved

### Flow 3: Review Past Performance

1. Sign in
2. Navigate to Session History
3. Select past session
4. Review feedback and metadata
5. Listen to audio playback
6. Identify areas to practice in next session

---

## Dependencies

### Internal Dependencies

- **MyShifu Codebase** - LangChain memory patterns, Supabase helpers, business layer utilities (reuse analysis in Architecture phase)
- **Next.js Stack** - Existing familiarity and patterns
- **Design Lab UX Deliverables** - Figma prototypes and usability research inform implementation

### External Dependencies

- **AssemblyAI Real-Time API** - Speech-to-text transcription (critical path)
- **Google Cloud TTS (Chirp 3 HD)** - Text-to-speech for AI responses (critical path)
- **Anthropic Claude API** - LLM conversation logic (critical path)
- **Vercel** - Hosting and deployment platform
- **Supabase** - Database and authentication

**Note:** All 3 external voice APIs are critical path - system cannot function without them. MyShifu reuse will be evaluated during Architecture phase to determine what's adaptable vs. rebuild.

---

## Assumptions

### Technical Assumptions (Highest Risk)

- AssemblyAI real-time STT is reliable enough for production use
- Google TTS sounds natural enough to avoid uncanny valley
- Voice pipeline latency <2s is achievable with current APIs
- Claude can maintain coherent interviewer persona throughout 15-minute sessions
- Browser MediaRecorder APIs work consistently across Chrome/Safari/Firefox/Edge
- MyShifu LangChain patterns are adaptable (or rebuild is acceptable)

### User Assumptions

- Users have working microphones
- Users have stable internet connection
- Users have quiet enough environment for voice practice
- Users are willing to speak out loud (not just listen)
- Users can commit 10-15 minutes per session
- Users have modern browsers (Chrome, Safari, Firefox, Edge)

### Market Assumptions

- Voice practice is perceived as more valuable than text-based prep
- Job interview prep is the right starting scenario
- Users will return for multiple sessions (retention assumption)
- $10-20/month pricing is viable (V2 assumption)

### Business Assumptions

- Claude API pricing remains stable through V1
- 15-20 hrs/week development pace is sustainable
- $3,000 budget is sufficient for development + beta + launch

### Validation Plan

- **Technical assumptions** → Validated in technical spike (Jan 11-24)
- **User assumptions** → Validated in beta (March 21 - April 11)
- **Market assumptions** → Validated through retention metrics and user feedback

---

## Out of Scope

### Explicitly NOT in V1

- Multiple scenario categories (only job interview behavioral questions)
- Custom scenario creation
- MyNotebook / knowledge ingestion from Google Drive, Notion
- Cross-session progress tracking / analytics dashboard
- Video recording (audio only)
- Pause/resume mid-conversation
- Real-time transcription display
- Subscription/payment processing
- Mobile native apps (web only, responsive design)
- Multiple interviewer personas (single AI persona)
- Social features (sharing, leaderboards, community)
- Admin analytics dashboard

### Hard Boundaries

- No payment processing in V1
- No third-party integrations except voice APIs (AssemblyAI, Google TTS, Claude)
- No native mobile apps
- No real-time collaboration features
- No user-generated content

### Deferred to V1.5+

See Product Brief "Future Considerations" section for detailed V1.5, V2, and V2+ roadmap.

---

## Open Questions

### For Technical Spike (Jan 11-24)

- [ ] What is actual end-to-end voice pipeline latency with AssemblyAI + Claude + Google TTS?
- [ ] What timeout values should we use for each API? (Initial targets: 5s STT, 10s Claude, 5s TTS)
- [ ] How do we handle turn-taking detection reliably? (VAD thresholds, silence duration)
- [ ] What's the token cost per conversation at various difficulty levels?

### For Beta (March 21 - April 11)

- [ ] Do users actually speak out loud in real environments, or is it a barrier?
- [ ] What's the actual session completion rate?
- [ ] What's the return rate (2nd session, 3rd session)?
- [ ] Which difficulty settings do users prefer?
- [ ] Is feedback quality sufficient to be actionable?

### For Post-Launch

- [ ] What's the viable pricing model? ($10/month? $20/month? Free tier?)
- [ ] Which user segment has highest retention?
- [ ] Which scenario types should we add first in V1.5?

---

## Approval & Sign-off

### Stakeholders

**Primary Stakeholders:**
- **Will Streeter (Founder/Designer/Developer)** - High influence - All product, design, and technical decisions
- **Design Lab (Educational Program)** - High influence - UX methodology validation, timeline milestones
- **Beta Users (15-20 testers)** - Medium influence - Feedback informs iterations, don't approve decisions

**Secondary Stakeholders:**
- **Anthropic/Claude** - Medium influence - API terms, pricing, usage policies
- **AssemblyAI & Google Cloud** - Low influence - Service providers
- **Future users (job seekers)** - Medium influence - Represented through personas and research
- **Potential investors/partners** - Low influence (currently) - Product is proof of concept

**Approval Authority:**
Solo founder - all decisions made by Will Streeter. Design Lab provides guidance/milestones but doesn't have veto power.

### Approval Status

- [x] Product Owner (Will Streeter)
- [ ] Engineering Lead (Will Streeter)
- [ ] Design Lead (Will Streeter)
- [ ] QA Lead (Will Streeter)

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-01-04 | willstreeter | Initial PRD - 15 FRs, 13 NFRs, 4 Epics |

---

## Next Steps

### Phase 3: Architecture

Run `/architecture` to create system architecture based on these requirements.

The architecture will address:
- All functional requirements (FRs)
- All non-functional requirements (NFRs)
- Technical stack decisions
- Data models and APIs
- System components
- MyShifu codebase reuse analysis

### Phase 4: Sprint Planning

After architecture is complete, run `/sprint-planning` to:
- Break epics into detailed user stories
- Estimate story complexity
- Plan sprint iterations
- Begin implementation

---

**This document was created using BMAD Method v6 - Phase 2 (Planning)**

*To continue: Run `/workflow-status` to see your progress and next recommended workflow.*

---

## Appendix A: Requirements Traceability Matrix

| Epic ID | Epic Name | Functional Requirements | Story Count (Est.) |
|---------|-----------|-------------------------|-------------------|
| EPIC-001 | User Onboarding & Account Management | FR-001, FR-002 | 3-5 |
| EPIC-002 | Audio Setup & Session Configuration | FR-003, FR-004, FR-010, FR-011 | 4-6 |
| EPIC-003 | Voice Conversation Engine | FR-005, FR-006, FR-007, FR-008, FR-009, FR-012 | 8-12 |
| EPIC-004 | Post-Session Feedback & History | FR-013, FR-014, FR-015 | 4-6 |

**Total FRs:** 15
**Total Estimated Stories:** 19-29

**Note:** Story count is higher than typical Level 2 projects (5-15 stories) due to technical complexity of EPIC-003 (Voice Conversation Engine). This epic integrates 3 external APIs into seamless real-time experience and represents the core product value.

---

## Appendix B: Prioritization Details

### Functional Requirements Prioritization

**Must Have: 15 FRs (100%)**
- FR-001 through FR-015

**Should Have: 0 FRs**

**Could Have: 0 FRs**

**Won't Have (V1): See "Out of Scope" section**

**Analysis:**
All V1 FRs are Must Have, reflecting ruthless scope discipline from Product Brief. This is the minimum viable product - removing any FR would break the core value proposition.

### Non-Functional Requirements Prioritization

**Must Have: 11 NFRs**
- NFR-001: Voice Pipeline Latency <2s (make-or-break)
- NFR-002: Feedback Generation Speed
- NFR-003: Zero Crashes During Conversation
- NFR-004: First-Time Success Rate >90%
- NFR-005: User Data Privacy (GDPR/CCPA)
- NFR-006: Authentication Security
- NFR-007: Browser Support
- NFR-008: Audio Quality (WER <15%)
- NFR-009: No Instructions Required
- NFR-010: Beta User Capacity
- NFR-012: Cost Control (API Budget)

**Should Have: 2 NFRs**
- NFR-011: Code Quality (important for future maintenance)
- NFR-013: Graceful Degradation (UX quality of life)

**Analysis:**
Most NFRs are Must Have because they define the quality bar for V1 success. NFR-001 (latency) and NFR-003 (zero crashes) are particularly critical - failure on either would invalidate the product.

### Epic Prioritization

**All 4 epics are Must Have for V1:**
1. **EPIC-001** - Foundation for all user-specific features
2. **EPIC-002** - Prevents bad audio experiences
3. **EPIC-003** - THE PRODUCT (core value)
4. **EPIC-004** - Closes the learning loop (practice → training)

**Dependency Chain:**
EPIC-001 → EPIC-002 → EPIC-003 → EPIC-004

Users must onboard (EPIC-001) before they can configure audio (EPIC-002) before they can have conversations (EPIC-003) before they can receive feedback (EPIC-004).

### Risk-Based Prioritization

**Technical Spike Priority (Jan 11-24):**
Focus on validating EPIC-003 (Voice Conversation Engine) because:
- Highest technical risk (3 API integrations)
- Make-or-break for product viability
- NFR-001 (latency <2s) must be proven achievable

**Development Priority (Jan 25 - Mar 14):**
1. EPIC-003 (Voice Conversation Engine) - Core product, longest to build
2. EPIC-001 (User Onboarding) - Required for beta testers
3. EPIC-002 (Audio Setup) - Required before conversations
4. EPIC-004 (Feedback & History) - Completes the loop

**Note:** This differs from dependency chain. Build the riskiest, most complex epic first to fail fast if it won't work.
