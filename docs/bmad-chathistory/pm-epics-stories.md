# PM - Epis/Stories

Available documents:
- "System Architecture": `docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md`
- "Product Requirements Document: discourser.ai": `docs/planning-artifacts/prd-discourser-ai-2026-01-04.md` 
- "Product Brief: discourser.ai": `docs/planning-artifacts/product-brief-discourser-ai-2026-01-03.md`

## Create Epocs/Stories

- Invoke PM
```
/pm
```
- Response:
```
John | Product Manager
Hi Gabe. I’m John, your Product Manager agent. I’m here to help with PRDs, epics, stories, and keeping everything aligned so we ship the right thing.
You can type /bmad-help anytime for guidance (e.g. /bmad-help where should I start with an idea I have that does XYZ).
Menu
[MH] Redisplay Menu Help
[CH] Chat with the Agent about anything
[CP] Create PRD: Expert-led facilitation to produce your Product Requirements Document
[VP] Validate PRD: Validate a Product Requirements Document is comprehensive, lean, well organized and cohesive
[EP] Edit PRD: Update an existing Product Requirements Document
[CE] Create Epics and Stories: Create the Epics and Stories listing (specs that drive development)
[IR] Implementation Readiness: Ensure the PRD, UX, Architecture, and Epics and Stories list are aligned
[CC] Course Correction: Decide how to proceed when a major change is needed mid-implementation
[PM] Start Party Mode
[DA] Dismiss Agent
Reply with a number (1–10), a command (e.g. CP, MH, DA), or a short description of what you want to do.
```
- Create `epics.md`
```
CE
```
- Response:
```
Create Epics and Stories — Step 1: Validate prerequisites
Gabe, this step checks that we have the right inputs and then pulls all requirements into one place so we can turn them into epics and stories.
Prerequisite check
I looked in docs/planning-artifacts and found:
Required	Status	Document
PRD	✅ Found	prd-discourser-ai-2026-01-04.md
Architecture	✅ Found	architecture/architecture-discourser-ai-2026-01-05.md
UX Design	⚪ None	No UX doc (optional; we can add one later if you have it)
So we have the two mandatory inputs: PRD and Architecture.
Before I create the epics doc and pull in requirements:
Any other documents you want included in the analysis (e.g. product brief, design specs, API specs)?
Anything to exclude? Should both of the above files be used as-is, or do you want to leave out any part (e.g. a section or appendix)?
Reply with “looks good” / “use these two” (or list any extra docs / exclusions). Once you confirm, I’ll create docs/planning-artifacts/epics.md from the template, extract FRs, NFRs, and additional requirements from the PRD and Architecture, and show you the inventory for a quick check before we continue.
```
- Add product brief
```
include product brief from `docs/planning-artifacts/product-brief-discourser-ai-2026-01-03.md`
```
- Response:
```
Created docs/planning-artifacts/epics.md with the product brief included in inputDocuments. Here’s what’s in it:
Functional requirements (15)
FR1–FR4: Onboarding, Auth, Microphone setup, Speaker/volume test
FR5–FR7: Real-time STT (AssemblyAI), TTS (Chirp 3 HD), Claude conversation logic
FR8–FR10: Turn-taking, Session state, Two paths (Quick Start / MyQueue)
FR11–FR15: Difficulty settings, Conversation UI, Post-session feedback, Audio playback, Session history
Non-functional requirements (13)
Performance: NFR-001 voice pipeline &lt;2s, NFR-002 feedback streaming &lt;30s
Reliability: NFR-003 zero crashes, NFR-004 first-time success 90%+, NFR-013 graceful degradation
Security: NFR-005 privacy (GDPR/CCPA), NFR-006 auth (bcrypt, OAuth, HTTPS)
Compatibility / usability: NFR-007 browsers, NFR-008 audio quality (WER &lt;15%), NFR-009 no instructions required
Scale / cost / maintainability: NFR-010 15–20 beta users, NFR-011 code quality, NFR-012 $3K API budget
Additional requirements
Architecture: Next.js 16 + Supabase + Vercel; event-driven voice pipeline; REST + WebSocket; RLS; timeouts/retry/circuit breaker; monitoring and cost tracking.
Product brief: Judgment-free, on-demand practice; feedback must feel specific and actionable; user segments and self-assessment drive defaults and difficulty.
Checks
Any FRs missing or wrong for what you want built?
Any NFRs or constraints missing?
Anything from the product brief or architecture you want explicitly called out (or dropped) in the epics doc?
Reply with any changes. When you’re happy with the requirements, say [C] to continue to the next step (epic design).
```
- Continue:
```
C
```
- Step 2 — Design Epic List
```
Step 2 — Design Epic List
Reviewing the requirements in epics.md and proposing an epic structure organized by user value.
Epic design principles (short)
User-value first: Each epic delivers a clear user outcome.
Requirements grouping: Related FRs are grouped into one epic.
Incremental delivery: Each epic is usable on its own.
Logical flow: Order follows how users actually use the product.
Dependency rule: Later epics can build on earlier ones; no epic depends on a later epic to work.
Organizing by user value, not by technical layers (no “Database”, “API”, “Frontend” epics).
Proposed epic list (4 epics)
#	Epic	User outcome	FRs
1	Account & Onboarding	User can sign up, log in, complete onboarding, and land on the dashboard with “Dive Right In” / “See the Setup First”.	FR1, FR2
2	Session Setup & Readiness	User can verify mic and speaker, choose Quick Start or MyQueue, and set difficulty. Ready to start a session.	FR3, FR4, FR10, FR11
3	Live Voice Conversation	User can have a real-time voice conversation with the AI (STT, TTS, Claude, turn-taking, session state, conversation UI).	FR5, FR6, FR7, FR8, FR9, FR12
4	Review & Progress	User can get post-session feedback (“Grounded” / “To Sharpen”), replay session audio, and see session history.	FR13, FR14, FR15
Dependencies: 1 → 2 → 3 → 4. Each epic is standalone for its slice; later epics assume earlier ones exist.
FR coverage map
FR	Epic	Description
FR1	Epic 1	User Onboarding
FR2	Epic 1	User Authentication
FR3	Epic 2	Microphone Setup & Permissions
FR4	Epic 2	Speaker/Volume Test
FR5	Epic 3	Real-Time Speech-to-Text
FR6	Epic 3	Text-to-Speech Output
FR7	Epic 3	Claude-Powered Conversation Logic
FR8	Epic 3	Turn-Taking Management
FR9	Epic 3	Session State Management
FR10	Epic 2	Two User Paths (Quick Start / MyQueue)
FR11	Epic 2	Configurable Difficulty Settings
FR12	Epic 3	Conversation Interface
FR13	Epic 4	Post-Session Feedback
FR14	Epic 4	Audio Playback
FR15	Epic 4	Session History
All 15 FRs are covered.
Questions for you
Does this epic structure match how you think about the product?
Are the user outcomes right for each epic?
Any epic you’d split, merge, or rename?
Any dependencies or ordering you’d change?
When you’re happy with it, say you approve this epic structure (or ask for edits). After approval, I’ll update epics.md with the epic list and coverage map, then we can move to story creation.
Select an option: [A] Advanced Elicitation · [P] Party Mode · [C] Continue
```
- click Keep & Response:
```
C
```
- Step 3 — Create Epics and Stories
```
Saved epic list and coverage map. Following step 3: we'll process epics in order and add stories using the template (user story + Given/When/Then AC). We'll create only the DB/entities each story needs and keep stories independent (no later-story dependencies).
Starting with Epic 1.
Epic 1: Account & Onboarding
Goal: User can sign up, log in, complete onboarding, and land on the dashboard with "Dive Right In" / "See the Setup First".
FRs: FR1 (Onboarding), FR2 (Authentication)
NFRs: NFR-005 (privacy consent), NFR-006 (auth security), NFR-009 (no instructions required)
Proposed story breakdown (Epic 1):
Story	Title	Capability
1.1	User registration (email/password)	Sign up with email and password; account created and preferences stored.
1.2	User login & logout	Sign in with email/password or OAuth (Google); sessions persist; user can log out.
1.3	Onboarding flow	Complete 4-screen onboarding (name/purpose, level, time, optional knowledge) in under 2 minutes; preferences saved.
1.4	Dashboard landing	After onboarding, land on dashboard with "Dive Right In" and "See the Setup First" options.
Order: 1.1 → 1.2 → 1.3 → 1.4 (each story usable without later ones).
If this breakdown works for you, I’ll write full stories (title, user story, Given/When/Then AC) for 1.1–1.4 next. If you want to add, drop, or reorder stories, say how you’d like it changed.
```
- Epic 1 looks good:
```
Yes, works
```
- Epic 1 is written into docs/planning-artifacts/epics.md 
```
Epic 1 is written into docs/planning-artifacts/epics.md with all 4 stories and Given/When/Then acceptance criteria.
Epic 1 summary
Story	Title	FRs
1.1	User Registration (Email/Password)	FR2
1.2	User Login & Logout	FR2
1.3	Onboarding Flow	FR1
1.4	Dashboard Landing	FR1
FR1 and FR2 are fully covered. NFR-005, NFR-006, and NFR-009 are referenced in the AC where relevant.
Next: Epic 2 — Session Setup & Readiness
Goal: User can verify mic and speaker, choose Quick Start or MyQueue, and set difficulty so they’re ready to start a session.
FRs: FR3 (Microphone Setup), FR4 (Speaker/Volume Test), FR10 (Two Paths), FR11 (Difficulty Settings)
Proposed story breakdown for Epic 2:
Story	Title
2.1	Microphone setup & permissions
2.2	Speaker/volume test
2.3	Quick Start path (Dive Right In)
2.4	MyQueue path (See the Setup First) & difficulty settings
If this works, I’ll write full stories 2.1–2.4 (user story + AC) and append them to the doc. If you want different stories or order, say how you’d like it.
```
- Write next epic
```
Yes, works
```
- Continue
```
Epic 2 is written into epics.md with all 4 stories.
Epic 2 summary
Story	Title	FRs
2.1	Microphone Setup & Permissions	FR3
2.2	Speaker/Volume Test	FR4
2.3	Quick Start Path (Dive Right In)	FR10, FR11
2.4	MyQueue Path & Difficulty Settings	FR10, FR11
FR3, FR4, FR10, and FR11 are covered.
Next: Epic 3 — Live Voice Conversation
Goal: User can have a real-time voice conversation with the AI (STT, TTS, Claude, turn-taking, session state, conversation UI).
FRs: FR5 (STT), FR6 (TTS), FR7 (Claude conversation), FR8 (Turn-taking), FR9 (Session state), FR12 (Conversation interface)
Proposed story breakdown (Epic 3):
Story	Title
3.1	Real-time speech-to-text (AssemblyAI)
3.2	Text-to-speech output (Google Chirp 3 HD)
3.3	Claude conversation logic & turn-taking
3.4	Session state (intro / active / wrap-up) & conversation UI
If this works, I’ll write full stories 3.1–3.4 and append them. Want any changes to titles or scope?
```
- Yes, continue
```
Yes, continue
```
- Generate Epic 3 stories
```
Epic 3 is written into epics.md with all 4 stories.
Epic 3 summary
Story	Title	FRs
3.1	Real-Time Speech-to-Text (AssemblyAI)	FR5, NFR-001
3.2	Text-to-Speech Output (Google Chirp 3 HD)	FR6, NFR-001
3.3	Claude Conversation Logic & Turn-Taking	FR7, FR8
3.4	Session State & Conversation Interface	FR9, FR12, NFR-003
FR5–FR9 and FR12 are covered.
Next: Epic 4 — Review & Progress
Goal: User can get post-session feedback ("Grounded" / "To Sharpen"), replay session audio, and view session history.
FRs: FR13 (Post-session feedback), FR14 (Audio playback), FR15 (Session history)
Proposed story breakdown (Epic 4):
Story	Title
4.1	Post-session feedback ("Grounded" / "To Sharpen")
4.2	Audio playback (replay session recording)
4.3	Session history (list, access feedback & playback)
If this works, I’ll write full stories 4.1–4.3 and append them to finish the epics document.
```
- Go ahead with Epic 4
```
Epic 4 is in epics.md and frontmatter is updated.
Epic 4 summary
Story	Title	FRs
4.1	Post-Session Feedback ("Grounded" / "To Sharpen")	FR13, NFR-002
4.2	Audio Playback (Replay Session Recording)	FR14
4.3	Session History (List, Feedback & Playback)	FR15
FR13, FR14, and FR15 are covered.
Step 3 complete
Epics: 4 (Account & Onboarding, Session Setup & Readiness, Live Voice Conversation, Review & Progress)
Stories: 15 total (4 + 4 + 4 + 3)
FR coverage: All 15 FRs mapped to stories
Template: Overview, requirements inventory, FR coverage map, epic list, and full epic sections with Given/When/Then AC
The epics document is ready for development and for step 4 (final validation).
Select an option: [A] Advanced Elicitation · [P] Party Mode · [C] Continue
```
- Continue
```
C
```
- Step 4: Final validation
```
Step 4: Final validation
Validation checks:
Check	Result
FR coverage	All 15 FRs mapped to at least one story; AC align with FRs.
Starter template	Architecture does not require a separate “starter template” story; stack (Next.js, Supabase, Vercel) is covered in implementation.
DB/entities	No “create all tables upfront” story; stories introduce data only where needed (e.g. auth, sessions).
Story quality	Each story has Given/When/Then AC, references FRs, and is implementable by a single dev; no forward dependencies.
Epic structure	Epics are user-value (Account, Session Setup, Live Conversation, Review); dependencies flow 1→2→3→4.
Epic independence	Epic 2 does not depend on Epic 3; Epic 3 uses 1 & 2; Epic 4 uses 3.
Within-epic order	Stories in each epic depend only on earlier stories in that epic.
Placeholders	None; document is complete.
Summary: 4 epics, 15 stories, 15 FRs covered. docs/planning-artifacts/epics.md is validated and ready for development.
All validations complete. [C] Complete Workflow
```
- Complete Workflow
```
C
```
- Create Epics and Stories — workflow complete
```
Create Epics and Stories — workflow complete
docs/planning-artifacts/epics.md is validated and ready for development.
Deliverables:
4 epics: Account & Onboarding → Session Setup & Readiness → Live Voice Conversation → Review & Progress
15 stories with Given/When/Then acceptance criteria
15 FRs mapped to stories; NFRs referenced where relevant
Input docs: PRD, Architecture, Product Brief
Next steps you might take:
Use Implementation Readiness [IR] (PM menu) to confirm PRD, UX, Architecture, and epics are aligned before development.
Hand the epics doc to dev for sprint planning or story-by-story implementation.
Run Sprint Planning (SM agent) when you’re ready to break work into sprints.
If you want, we can go deeper on any epic, story, or how to use the epics doc (e.g. with a Scrum Master or dev team).
```
- Dismiss Agent
```
DA
```