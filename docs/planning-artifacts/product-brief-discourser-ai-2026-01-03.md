# Product Brief: discourser.ai

**Date:** 2026-01-03
**Author:** willstreeter
**Version:** 1.0
**Project Type:** web-app
**Project Level:** 2

---

## Executive Summary

Discourser.AI is a voice-first AI platform that lets users practice high-stakes conversations - like job interviews - by speaking with an AI that responds naturally in real-time. It's for job seekers, professionals, and anyone who wants to build confidence and skill in discourse situations where practice is hard to get. Unlike text-based prep tools or mock interviews that require scheduling with another person, Discourser provides on-demand, judgment-free practice that feels like a real conversation.

---

## Problem Statement

### The Problem

Job seekers need to practice interviewing, but realistic practice is hard to get. Consider Sarah, a software engineer preparing for a senior role interview next week. She has three options:

**Ask a friend or colleague** - Awkward to request, they may not know how to interview well, and she feels judged. Most people do this once or twice at most.

**Use text-based prep tools** - Flashcards and written Q&A don't build the verbal fluency and quick thinking that interviews actually require. Reading "tell me about a time you led a team" is nothing like hearing it and responding out loud under pressure.

**Hire a coach or schedule mock interviews** - Expensive ($50-200/session), requires scheduling, limited availability. She can maybe afford 1-2 sessions.

The core frustration: Interviews are conversations - they require verbal articulation, composure, and real-time thinking. But all the accessible practice tools are text-based. The realistic options (humans) are scarce, expensive, and socially awkward to arrange.

The result: Most people go into high-stakes interviews under-practiced. They know what they want to say but stumble when they have to actually say it. The skill gap isn't knowledge - it's verbal fluency under pressure. And that only comes from reps.

### Why Now?

Three things have converged:

**AI voice technology just crossed the quality threshold.** Until recently, AI voices sounded robotic - fine for GPS directions, but not for simulating a human conversation. Google's Chirp 3 HD and similar models now sound natural enough that practicing with them feels like talking to a real person, not a chatbot. This wasn't possible even 18 months ago.

**LLMs can finally hold a coherent, contextual conversation.** Claude and GPT-4 class models can play a role (interviewer), remember what you said earlier, ask relevant follow-ups, and adapt. Previous chatbots followed scripts. These models can actually interview - probe for specifics, challenge vague answers, redirect tangents.

**Remote/hybrid work normalized video interviews.** People are already comfortable talking to screens. The mental barrier to practicing with an AI on screen is lower than it would have been pre-2020. And with more interviews happening remotely, the practice environment (laptop + mic) matches the real environment.

The technology matured, user behavior shifted, and the gap remains unfilled. Text-based prep tools haven't evolved. Human coaching doesn't scale. Voice AI is now good enough to fill the middle.

### Impact if Unsolved

**Impact on individuals like Sarah:**

- They underperform in interviews despite being qualified. The gap between knowing what to say and saying it well under pressure costs them opportunities. They walk out thinking "I knew that answer, I just didn't say it right."
- Confidence erodes over time. Each stumbled interview makes the next one harder. Some people start self-selecting out of opportunities - not applying for stretch roles because they "don't interview well."
- Career trajectories diverge. Two equally qualified candidates - one who's had reps, one who hasn't - will have very different outcomes. Practice isn't just preparation, it's a career multiplier.

**Broader consequences:**

- **Inequity gets baked in.** Who gets realistic practice today? People with professional networks, expensive coaches, or parents who know how to prep them. First-generation professionals, career changers, and anyone without those resources wings it. The interview skills gap mirrors privilege gaps.
- **Employers miss talent.** Companies optimize for "good interviewers" when they want "good employees." Candidates who can't articulate their experience clearly get filtered out, even when they'd excel in the role.
- **Non-native speakers and neurodiverse candidates are disproportionately affected.** People who need more practice to feel comfortable with verbal articulation - whether due to language, anxiety, or processing differences - have the fewest options for getting it.

The bottom line: Verbal fluency under pressure is a trainable skill, but we've gatekept the training. The people who need practice most have the least access to it.

---

## Target Audience

### Primary Users

**Segment 1: New Graduates & Early Career**
- Age 18-25
- Recent grads, bootcamp completers, or entering workforce for first time
- Little to no interview experience - every interview feels high-stakes
- Challenges:
  - "I don't have much experience to talk about"
  - "I don't know what 'good' looks like in an interview"
  - "I get nervous and freeze up"
  - No professional network to ask for mock interviews
- Highly price sensitive - need free or very low-cost options
- Digital natives, comfortable with AI and voice tech

**Segment 2: Mid-Career Professionals in Transition**
- Age 25-45
- 3-15 years experience, pursuing growth roles or career pivots
- Interview occasionally but want to level up
- Challenges:
  - "I know what I want to say but stumble under pressure"
  - "I need practice structuring my stories (STAR method)"
  - Busy schedules, need on-demand practice
- Willing to pay for quality tools that save time

**Segment 3: Experienced Professionals & Career Changers**
- Age 45-60+
- Senior/executive roles or pivoting to new industries
- May not have interviewed in years
- Challenges:
  - "I have so much experience, I don't know how to be concise"
  - "Interviewing feels different now - more behavioral, more video"
  - "I'm rusty and need to shake off the cobwebs"
  - Face ageism - need to be extra sharp
- Value quality and professionalism, less price sensitive

**What unites all three:** They need realistic verbal practice, can't easily get it, and the stakes feel high. The core problem is the same - just different flavors of it.

### Secondary Users

**1. Career Coaches & Interview Prep Consultants**
- Use Discourser as a tool to assign "homework" between paid sessions
- "Practice 3 behavioral questions before our next call"
- Extends their value without adding their time
- Could be a B2B channel - coaches recommend or white-label the tool

**2. University Career Centers**
- Serve thousands of students with limited staff
- Currently run mock interview days that reach a fraction of students
- Discourser could provide unlimited practice at scale
- Potential for institutional licensing (B2B2C)

**3. Coding Bootcamps & Professional Training Programs**
- Graduates often have technical skills but struggle with interviews
- Bootcamps are incentivized to improve job placement rates
- Natural partnership - bundle Discourser with career services
- Lambda School, General Assembly, etc.

**4. Recruiters & Talent Acquisition Teams**
- Some might share with candidates before interviews: "Here's a tool to prep"
- Reduces no-shows and improves candidate quality
- Lighter use case, but could drive referrals

**5. HR / Learning & Development Teams**
- Internal promotion interviews, leadership assessments
- Help employees prep for internal mobility conversations
- Enterprise licensing opportunity (V2+)

**6. Non-Native English Speakers / ESL Programs**
- Interview prep overlaps with professional English fluency
- Language schools could integrate for business English training
- International students preparing for jobs in English-speaking markets

**Key insight for MVP:** These are all V2+ opportunities. For V1, we focus on the individual job seeker (B2C). But the platform we build should keep these expansion paths in mind - especially career centers and bootcamps, which could drive volume quickly.

### User Needs

**Top 3 User Needs (Jobs-to-be-Done):**

**1. Need to build verbal fluency under pressure**

It's not about knowing the answer - it's about being able to say it clearly when someone is watching and waiting. Users need to train the muscle of thinking and speaking simultaneously, handling pauses without panic, and recovering when they stumble. This only comes from repetition in realistic conditions. Reading answers silently doesn't build this. Talking out loud to a wall doesn't build this. They need to practice responding to someone.

**2. Need judgment-free repetition on demand**

Practice requires reps - lots of them. But every rep with a human carries social weight: asking for someone's time, feeling evaluated, not wanting to look stupid. Users need a space where they can stumble, restart, try again, and stumble again without embarrassment. Available at 11pm the night before an interview, or for 15 minutes during lunch, or ten times in a row on the same question until it feels right.

**3. Need to hear themselves and know if they're improving**

Users can't objectively assess their own performance. They need external signal: Did I actually answer the question? Did I ramble? Did I hit the key points? Was that better than last time? The feedback doesn't need to be perfect - just enough to close the loop between practice and progress. Without feedback, practice is just repetition. With feedback, it becomes training.

| Need | Why Current Solutions Fail |
|------|---------------------------|
| Verbal fluency under pressure | Text prep doesn't train speaking |
| Judgment-free reps on demand | Humans are scarce, expensive, socially fraught |
| Feedback to know you're improving | Practicing alone gives no external signal |

These are the jobs Discourser is hired to do. Features serve these needs - not the other way around.

---

## Solution Overview

### Proposed Solution

Discourser.AI is a voice-first practice environment where users speak with an AI interviewer in real-time. You choose a scenario (like "UX Design Interview" or "Behavioral Questions"), configure how challenging you want it, and have an actual spoken conversation. The AI asks questions, listens to your answers, follows up naturally, and afterward provides feedback on how you did.

It's not a chatbot. It's not flashcards. It's a practice room with an AI sparring partner.

**User Experience Walkthrough:**

**Opening the app (first time):**
User hits a simple 4-screen onboarding:
1. "How should we address you?" + "What brings you here?" (job interview prep, promotion, etc.)
2. "How would you describe yourself?" (student, junior professional, mid-career, experienced)
3. "How much time do you have?" (5-10 min daily, 15-30 min few times/week, 1+ hours)
4. Optional: Connect knowledge sources (Google Drive, Notion) - skippable

Then they land on the Dashboard with a clear decision point:
- "Dive Right In" → Quick Start path (smart defaults, straight to audio setup)
- "See the Setup First" → MyQueue path (browse scenarios, understand options, then start)

**Starting a practice session:**

*Quick Start path:*
1. Audio setup (microphone check with visual waveform, speaker test with volume slider)
2. Brief attribute configuration (Conversation Flow, Question Complexity, Discourse Tone, Response Pacing - each at Beginner/Intermediate/Advanced)
3. Pre-launch screen shows scenario and studio controls
4. Press "Start Discoursing" → conversation begins

*MyQueue path:*
1. Three-column interface: queue list (left), scenario detail (center), settings (right)
2. See what you'll practice - description, sample questions, topics covered
3. Adjust settings if desired
4. "Start Discoursing" → audio setup → conversation begins

**What the interaction feels like:**

You're looking at a video panel showing the AI interviewer(s). They ask a question out loud. You speak your answer naturally - no buttons to push, no "press to talk." The AI listens, waits for you to finish, then responds: maybe a follow-up question, maybe pivoting to a new topic, maybe asking you to elaborate.

Status indicators show "They're speaking" or "It's your turn." A timer tracks elapsed time. Studio controls remain accessible (pause, adjust volume, end session).

It feels like a video call interview - but one where you can stumble, restart, and try again without judgment.

**After the conversation:**
- Loading screen: "Reviewing your conversation for an insightful debriefing" (AI processing)
- Results page with:
  - Session metadata (duration, questions answered, level)
  - Conversation Review: "Grounded" (strengths) and "To Sharpen" (areas for improvement)
  - What's Next Recommendations: suggested follow-up scenarios
  - Audio playback option
  - Patterns & Progress tracking (over time)

### Key Features

**Core V1 Features (Ruthlessly Minimal):**

| Feature | Why It's Essential | What It Delivers |
|---------|-------------------|------------------|
| Voice input/output | This IS the product - can't practice speaking by typing | Verbal fluency under pressure |
| One scenario type | Prove the concept works before expansion | Focused, complete experience |
| Configurable difficulty | Beginner needs different experience than advanced | Appropriate challenge level |
| Real-time AI conversation | Must feel like actual interview, not scripted Q&A | Realistic pressure simulation |
| Post-session feedback | Closes the loop - practice without feedback is just repetition | Know if you're improving |
| Audio playback | Hear yourself - often revelatory | Self-assessment capability |

**What's NOT in V1:**
- Multiple scenario categories (start with job interviews only)
- MyNotebook / knowledge ingestion (nice-to-have, not core)
- Cross-session progress tracking (valuable, but not MVP)
- Custom scenario creation (V2+)
- Video recording (audio only for V1)
- Subscription/payment (validate first, monetize later)

**The Simplest Version That Solves the Problem:**

V1 MVP =
1. Pick a pre-built interview scenario
2. Set your difficulty level
3. Have a 10-15 minute voice conversation with AI
4. Get feedback on what you did well and what to work on
5. Listen back to yourself

That's it. If those five things work well, users can build verbal fluency under pressure, get judgment-free reps on demand, and know if they're improving. Everything else is optimization.

### Value Proposition

**The core insight:** Every alternative either doesn't train the actual skill (speaking under pressure) or creates barriers that prevent sufficient practice.

**Head-to-Head Comparison:**

| Alternative | What It Does Well | Why It Falls Short | Discourser's Advantage |
|-------------|-------------------|-------------------|----------------------|
| YouTube videos | Free, abundant, expert advice | Passive consumption - you watch someone else talk, you don't practice talking yourself | Active practice vs. passive learning. Knowing what to say ≠ being able to say it. |
| Text-based tools (Interview Cake, Glassdoor) | Good for learning content, frameworks, example answers | Trains reading/writing, not speaking. No pressure, no real-time thinking. | Voice-first trains the actual modality. Interview is a conversation, not an essay. |
| Hiring a coach | Real human feedback, personalized, realistic pressure | $50-200/session, scheduling friction, limited reps, still feels like judgment | Unlimited reps at fraction of cost, available 24/7, truly judgment-free |
| Asking a friend | Free, convenient, human connection | Social friction (don't want to impose), inconsistent quality, feels awkward to repeat, they're not trained interviewers | No social debt, no judgment, can do 10 reps on same question without weirdness |
| Practice alone (mirror, recording yourself) | Free, always available | No external stimulus - you're not responding to anyone, no feedback, easy to quit early | AI creates realistic pressure, follows up, doesn't let you off the hook |

**The Compelling Value Proposition:**

For users who need realistic interview practice but can't easily access it: **Discourser gives you unlimited, judgment-free voice practice with an AI that actually interviews you - asks follow-ups, pushes back, and tells you how you did. Available whenever you need it, for a fraction of what a coach costs.**

**The three-part value:**
1. **It trains what actually matters** - Not your knowledge of frameworks, but your ability to articulate under pressure. The skill gap isn't "I don't know the answer" - it's "I couldn't say it well when they asked."
2. **It removes the barriers to sufficient practice** - Real improvement needs 10-20+ reps, not 1-2. Nobody has a friend willing to mock interview them 20 times. Nobody can afford 20 coaching sessions. Discourser makes high-volume practice possible.
3. **It creates realistic pressure without real consequences** - The AI doesn't know you, won't judge you, won't remember your worst attempt. But it also doesn't let you off easy - it follows up, waits for real answers, creates the productive discomfort that builds skill.

**One-Liner:** Discourser.AI: Practice interviews by actually talking - not reading, not typing, not watching. Get unlimited reps with an AI interviewer that responds like a real person and tells you how to improve.

---

## Business Objectives

### Context: Pre-Revenue Validation Phase

Discourser.AI is currently in product validation phase, not commercial launch. The immediate goal isn't revenue - it's proving the concept works well enough that users actually want to use it. Business objectives should reflect this reality: validate first, then scale.

### Goals

**Phase 1 Objectives (V1 MVP - Now through Q2 2025):**

*Primary Goal: Validate that voice-first interview practice delivers real value*

| Objective | Specific Target | Measurement | Timeframe |
|-----------|----------------|-------------|-----------|
| Ship working MVP | Functional voice conversation with feedback | Complete end-to-end flow works | April 2025 |
| Initial user testing | 10-20 users complete at least one full session | Session completion rate | April-May 2025 |
| Validate core value prop | Users report it's more useful than alternatives they've tried | Post-session survey (NPS, comparison questions) | May 2025 |
| Identify critical friction | Document top 5 usability issues blocking adoption | User feedback, drop-off analysis | May 2025 |

Success looks like: Users who try it want to use it again. They tell us it's better than practicing alone or with text tools. They can articulate what they got out of it.

Failure looks like: Users try once and don't return. Feedback is lukewarm ("it's fine"). Technical issues prevent meaningful practice.

**Phase 2 Objectives (V1.5 - Q3 2025):**

*Primary Goal: Achieve organic retention and early growth signals*

| Objective | Specific Target | Measurement | Timeframe |
|-----------|----------------|-------------|-----------|
| Retention | 30% of users complete 3+ sessions | Cohort retention analysis | Q3 2025 |
| Organic referral | 10% of new users come from referral | Attribution tracking | Q3 2025 |
| Expand scenarios | 3-5 scenario types based on user demand | User requests, completion rates by type | Q3 2025 |
| Prepare for monetization | Identify which features users would pay for | User interviews, feature surveys | Q3 2025 |

**Phase 3 Objectives (V2 - Q4 2025+):**

*Primary Goal: Sustainable business model*

| Objective | Specific Target | Measurement | Timeframe |
|-----------|----------------|-------------|-----------|
| Revenue | First paying customers (target: 100 subscribers) | Subscription revenue | Q4 2025 |
| B2B pipeline | 3-5 conversations with career centers/bootcamps | Qualified leads | Q4 2025 |
| Unit economics | Understand cost per session, LTV potential | Cost analysis, cohort revenue | Q4 2025 |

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

### Business Value

**Near-term (2025):**
- Product validation - Proof that voice-first interview practice works and users want it
- Portfolio asset - Demonstrable product for career advancement (UX design + technical execution)
- Foundation for scale - Architecture that can support growth without rebuild

**Medium-term (2026):**
- B2C revenue potential - $10-20/month subscription, targeting 1,000-10,000 active users = $10K-200K ARR
- B2B opportunity - University career centers, bootcamps, corporate L&D - larger contracts, stickier revenue

**Market opportunity context:**
- Interview coaching market: ~$2B globally
- Career services software: ~$1B and growing
- Adjacent markets: Professional development, sales training, communication skills

**Strategic positioning:**
- First-mover in voice-first interview practice (most competitors are text-based or require human coaches)
- Platform extensible to other discourse skills (sales calls, difficult conversations, presentations)
- AI cost curve favorable - voice processing getting cheaper rapidly

**Honest Assessment:**

What I know:
- The problem is real (validated through user research)
- Current solutions leave gaps (validated through competitive analysis)
- Users are interested in the concept (validated through usability testing)

What I don't know yet:
- Will the AI conversation quality be good enough?
- What price point works?
- Which user segment is most valuable?
- What's the actual retention curve?

The V1 MVP exists to answer these questions before investing in scale.

---

## Scope

### In Scope

**Core Voice Conversation Engine:**
- Real-time speech-to-text (AssemblyAI integration)
- Text-to-speech response (Google Chirp 3 HD)
- Claude-powered conversation logic
- Turn-taking management (detecting when user finishes speaking)
- Session state management (intro → active conversation → wrap-up)

**Single Scenario Type:**
- Job interview practice (behavioral/general questions)
- One pre-built scenario with ~10-15 question variations
- Fixed scenario structure (intro, 4-6 questions, closing)

**Configurable Difficulty:**
- Four attributes: Conversation Flow, Question Complexity, Discourse Tone, Response Pacing
- Three levels each: Beginner, Intermediate, Advanced
- Smart defaults based on user self-assessment
- Ability to override individual attributes

**Two User Paths:**
- "Dive Right In" (Quick Start) - audio setup → brief config → start
- "See the Setup First" (MyQueue) - preview scenario → adjust settings → audio setup → start

**Audio Setup:**
- Microphone permission and level check
- Speaker/volume test
- Visual feedback for voice detection

**Conversation Interface:**
- Video panel showing AI interviewer(s)
- Status indicator ("They're speaking" / "It's your turn")
- Session timer
- Basic studio controls (end session, volume)

**Post-Session Feedback:**
- AI-generated session summary
- "Grounded" (strengths) section
- "To Sharpen" (areas for improvement) section
- Audio playback of full conversation
- Session metadata (duration, questions answered, difficulty level)

**Basic Onboarding:**
- 4-screen initial setup (name, purpose, self-assessment, time availability)
- Skip option for knowledge source connection (no actual integration in V1)

**Authentication:**
- Basic auth (email/password or OAuth)
- User account to save session history
- No subscription/payment in V1

**Data Persistence:**
- Save completed sessions
- Store user preferences
- Basic session history list

### Out of Scope

**Explicitly excluded to prevent scope creep:**

| Feature | Why It's Out | When It Might Return |
|---------|--------------|---------------------|
| Multiple scenario categories | Prove one works first | V1.5 - after validating core loop |
| Custom scenario creation | Complex UX, not needed to validate concept | V2+ |
| MyNotebook / knowledge ingestion | Nice-to-have, adds significant complexity | V2+ |
| Google Drive / Notion integration | Onboarding shows option but doesn't connect | V2+ |
| Cross-session progress tracking | Requires multiple sessions, analytics infrastructure | V1.5 |
| "Patterns & Progress" dashboard | Depends on sufficient session data | V2+ |
| Video recording | Audio-only for V1, reduces complexity | V2+ |
| Pause/resume mid-conversation | Complicates state management, edge cases | V1.5 |
| Subscription/payment | Validate before monetizing | V2+ |
| Mobile app | Web-first, responsive design only | V2+ |
| Multiple interviewer personas | UI shows panel but behavior is uniform | V1.5 |
| Real-time transcription display | User sees conversation after, not during | V1.5 |
| "What's Next" recommendations | Results page shows static suggestions only | V1.5 |
| Social features | No sharing, no leaderboards, no community | V2+ |
| Admin dashboard | Manual database queries for analytics | V2 |

**Hard boundaries:**
- No payment processing
- No third-party integrations (except voice APIs and Claude)
- No native mobile apps
- No real-time collaboration features
- No user-generated content moderation

### Future Considerations

**V1.5 (Post-Validation Iteration):**
- Multiple scenario types (technical interviews, sales calls, etc.)
- Cross-session progress tracking
- Improved feedback granularity
- Pause/resume functionality
- Real-time transcription option
- "What's Next" smart recommendations
- Basic analytics dashboard

**V2 (Growth Phase):**
- Subscription model with free tier
- MyNotebook knowledge ingestion
- Custom scenario creation
- Google Drive / Notion integration
- Video recording option
- Detailed analytics and insights
- Multiple interviewer personas/styles

**V2+ (Platform Expansion):**
- B2B features (team management, bulk accounts)
- API for third-party integration
- Mobile native apps
- Additional discourse types (presentations, difficult conversations)
- AI-powered coaching suggestions
- Interview prep content library
- Community features

**The V1 Litmus Test:**

A user should be able to:
- ✅ Sign up and complete onboarding
- ✅ Choose Quick Start or See Setup First
- ✅ Configure difficulty level
- ✅ Complete audio setup
- ✅ Have a 10-15 minute voice conversation
- ✅ Receive feedback on their performance
- ✅ Listen back to their session
- ✅ See their session saved in history

If all eight work well, V1 is complete. Everything else is optimization or expansion.

---

## Key Stakeholders

### Primary Stakeholders

- **Will Streeter - Founder/Designer/Developer** - High influence. Everything. Product vision, UX design quality, technical execution, timeline, learning outcomes from Design Lab program. Success = shipping a product that works and demonstrates professional capability.

- **Design Lab - Educational Program** - High influence. UX methodology applied correctly, deliverables completed on schedule, portfolio-worthy output. Providing mentorship and structured curriculum. Defines UX phase milestones and methodology requirements.

- **Beta Users / Usability Test Participants** - Medium influence. A product that actually helps them practice. Willing to provide feedback in exchange for early access and influence on direction. Inform decisions through feedback, don't approve them.

### Secondary Stakeholders

- **Claude/Anthropic (AI Partner)** - Medium influence. Product built on their API. Interest in quality implementations that showcase capability. Bound by usage policies and API terms. Technical constraints, cost implications.

- **Voice API Providers (AssemblyAI, Google)** - Low influence. Revenue from API usage. Interest in successful implementations for case studies. Provide service, don't influence product direction.

- **Future Users (Job Seekers)** - Medium influence. Don't exist yet but represent who we're building for. Their anticipated needs drive design decisions. Represented through research and personas, not direct input.

- **Potential Future Investors/Partners** - Low influence (currently). Not engaged yet, but product serves as proof of concept for future fundraising or partnership conversations. May increase in V2+.

- **Career Centers / Bootcamps (Future B2B)** - Low influence (currently). Potential customers in V2+. Current influence is in keeping architecture extensible for their needs. Inform long-term architecture decisions.

### Solo Founder Context

In a solo project, "stakeholder management" is mostly:
- Managing yourself - Staying focused, avoiding burnout, maintaining momentum
- Honoring commitments - Design Lab deadlines, beta user expectations
- Building for future stakeholders - Documentation, clean architecture, explainable decisions

The stakeholder list will grow if the product succeeds. Current focus: keep it simple, ship V1, validate the concept.

---

## Constraints and Assumptions

### Constraints

**Budget Constraints:**
- $3,000 total budget - Meaningful runway but still requires discipline
- API costs are variable - High usage = budget burn before revenue
- Self-funded - Every dollar spent is personal risk
- Conservative spend target: $1,500-2,000, leaving $1,000-1,500 buffer

**Time Constraints:**
- 15-20 hours/week available - Full-time job + life responsibilities
- Design Lab UX phase wrapping up - UX decisions largely finalized; pivot to development
- Target MVP launch: April 2025 - ~3-4 months development time
- Sustainable pace required - Can't sprint for 4 months straight

**Technology Constraints:**
- Web platform only - No native mobile in V1
- Browser audio APIs - MediaRecorder, getUserMedia subject to permissions/security
- Voice pipeline latency - STT + LLM + TTS chain; must stay <2s perceived
- Claude context window - Long conversations = more tokens = more cost
- Committed stack - Next.js, Supabase, TypeScript, Tailwind (actually a benefit - proven patterns)
- Browser compatibility - Must support Chrome, Safari, Firefox, Edge

**Resource Constraints:**
- Solo founder - All roles: PM, designer, developer, QA, support
- No dedicated QA - Testing falls on me + beta users
- No DevOps expertise - Infrastructure must be simple
- Skill gaps - Voice/audio integration is new territory

**Legal/Compliance Constraints:**
- Audio recording = privacy - Users speaking about careers, potentially sensitive
- GDPR (if EU users) - Data handling, right to deletion, consent
- CCPA (California users) - Similar to GDPR
- API terms of service - Must comply with Claude, AssemblyAI, Google

**API/Platform Constraints:**
- Claude API rate limits - Tier-based; may throttle during high usage
- AssemblyAI real-time limits - Concurrent connection limits on free/starter tiers
- Google Cloud quotas - TTS has per-minute character limits
- Geographic availability - All services available in US; some regions may have latency

### Assumptions

**Technical Assumptions:**
- AssemblyAI real-time STT is reliable - *Risk if wrong: Core feature broken*
- Google TTS sounds natural enough - *Risk if wrong: Uncanny valley kills immersion*
- Voice pipeline latency <2s is achievable - *Risk if wrong: Laggy = broken experience*
- Claude maintains coherent interviewer persona - *Risk if wrong: Robotic/inconsistent conversations*
- Browser MediaRecorder works cross-browser - *Risk if wrong: Audio capture fails for subset of users*
- MyShifu LangChain patterns are adaptable - *Risk if wrong: More rebuild than reuse*

**User Assumptions:**
- Users have working microphones - *Risk if wrong: Can't use product*
- Users have stable internet - *Risk if wrong: Voice streaming fails*
- Users have quiet enough environment - *Risk if wrong: Background noise ruins experience*
- Users willing to speak out loud - *Risk if wrong: Adoption barrier*
- Users can commit 10-15 min per session - *Risk if wrong: Abandoned sessions*
- Users have Chrome/Safari/modern browser - *Risk if wrong: Compatibility issues*

**Market Assumptions:**
- Voice practice > text practice (perceived value) - *Risk if wrong: No differentiation*
- Job interview is right starting scenario - *Risk if wrong: Wrong market fit*
- Users will return for multiple sessions - *Risk if wrong: No retention, one-and-done*
- $10-20/month is viable price point - *Risk if wrong: Can't monetize*

**Business/External Assumptions:**
- Claude API pricing stable - *Risk if wrong: Unit economics break*
- Voice AI doesn't become commoditized instantly - *Risk if wrong: Competition overwhelms*
- 15-20 hrs/week is sustainable - *Risk if wrong: Burnout; missed deadlines*

**Highest-Risk Assumptions (Prioritized):**

Validate these first - they could sink the project:
1. Voice pipeline latency → Technical spike week 1-2
2. Claude as convincing interviewer → Prompt testing before full build
3. Users will actually talk out loud → Early beta with real conditions
4. Solo bandwidth sufficient → First month velocity check

---

## Success Criteria

### User Satisfaction Indicators

**What would users say that signals success:**
- "This is the first time I've actually practiced saying my answers out loud."
- "I felt nervous, like a real interview - but in a good way."
- "I didn't realize I said 'um' that much until I heard myself back."
- "I did five practice sessions the night before my interview. I've never been able to do that before."
- "I actually got the job, and I think this helped."

**What would users do that signals success:**

| Behavior | What It Means |
|----------|---------------|
| Come back for a second session unprompted | First session delivered enough value to earn another |
| Complete sessions instead of abandoning mid-way | Experience is engaging, not frustrating |
| Listen to their playback | They care about improving, trust the feedback |
| Tell someone else about it | Value clear enough to recommend |
| Ask "when can I pay for this?" | Perceived value exceeds free tier |
| Request specific scenarios | Engaged enough to want more |

**Red flags (failure indicators):**
- "It was fine" (lukewarm = death for consumer products)
- "I couldn't find a quiet place to try it"
- "It felt like talking to a robot"
- "I didn't know what to do with the feedback"
- Try once, never return

### Product Quality Benchmarks

**The experience must feel:**

| Quality | What It Means Concretely |
|---------|-------------------------|
| Responsive | <2s from finishing speaking to AI responding; no awkward dead air |
| Natural | Conversation flows like talking to a person, not a menu system |
| Useful | Feedback is specific enough to act on, not generic platitudes |
| Safe | Users feel comfortable stumbling, restarting, being imperfect |
| Complete | End-to-end flow works without hacks, workarounds, or apologies |

**Technical quality bar:**
- Zero crashes during conversation (session state is robust)
- Audio quality clear enough to understand (both directions)
- Works on first try for 90%+ of users (no "try refreshing" support)
- Feedback generates in <30 seconds post-conversation
- Sessions save reliably (no lost practice)

**UX quality bar:**
- New user can complete first session without instructions beyond onboarding
- Settings are understandable without reading documentation
- Error states are clear and recoverable
- The product feels intentional, not hacked together

### Personal/Professional Outcomes

**For me as a founder/designer, success means:**

| Outcome | Why It Matters |
|---------|---------------|
| Shipped a working product | Proves I can take something from concept to reality |
| Applied UX methodology rigorously | Design Lab investment paid off; skills are real |
| Built something people actually use | Not a portfolio piece that sits unused |
| Learned voice/AI integration | New technical capabilities; career growth |
| Demonstrated full-stack capability | Design + development + product thinking |
| Created foundation for potential business | Option value for future; not just a project |

**What I'd be proud to say in 6 months:**
"I built a voice AI product from scratch - designed the UX, wrote the code, tested with real users. People are using it to prepare for interviews, and they say it actually helps."

**What would feel like failure:**
- Abandoned mid-way (didn't ship)
- Shipped but no one uses it (wrong problem or bad execution)
- Works but feels embarrassing to show (quality too low)
- Burned out and dreading it (unsustainable process)

### Market Validation Signals

**Early signals (V1 Beta):**

| Signal | Threshold | What It Proves |
|--------|-----------|---------------|
| Organic word-of-mouth | 3+ users came from referral | Value clear enough to share |
| Unprompted testimonials | 2+ users volunteer positive feedback | Genuine enthusiasm, not politeness |
| Return usage | 30%+ do 3+ sessions | Retention exists |
| Feature requests | Users ask for specific additions | Engaged enough to want more |
| Comparison wins | Users say it's better than alternatives they've tried | Differentiated value |

**The "Gut Check" Success Definition:**

**V1 is successful if:**
A stranger with an upcoming job interview could find Discourser, sign up, complete a practice session, get useful feedback, and walk away feeling more prepared than when they started - without me holding their hand or apologizing for bugs.

**The product is validated if:**
People who try it want to use it again, and tell other people about it without being asked.

**The project is a success for me if:**
I ship something real, learn a ton, and create optionality for what comes next - whether that's growing Discourser into a business, using it as a portfolio centerpiece, or taking the skills to my next role.

**Success Is Not:**
- Perfection (V1 will have rough edges)
- Viral growth (not the goal for MVP)
- Revenue (validation before monetization)
- Impressing investors (not seeking funding)
- Competing with established players (carving own niche)

Success is: A working product that delivers real value to real users, built sustainably by one person, that proves the concept has legs.

---

## Timeline and Milestones

### Overview

| Milestone | Target Date | Duration |
|-----------|------------|----------|
| Now | January 3, 2025 | — |
| BMAD Setup Complete | January 10, 2025 | 1 week |
| Technical Spike Complete | January 24, 2025 | 2 weeks |
| Core Voice Engine Working | February 14, 2025 | 3 weeks |
| Full MVP Feature Complete | March 14, 2025 | 4 weeks |
| Beta Launch | March 21, 2025 | 1 week buffer |
| Beta Feedback & Iteration | March 21 - April 11 | 3 weeks |
| V1 Public Launch | April 15, 2025 | — |

Total development time: ~14 weeks at 15-20 hrs/week = 210-280 hours

### Target Launch

**V1 Public Launch: April 15, 2025**

### Key Milestones

**Phase 1: Foundation (Jan 3 - Jan 24)**

*Week 1: BMAD & Project Setup (Jan 3-10)*
- ✅ Complete Product Brief (in progress now)
- Generate PRD from Product Brief
- Create Architecture document
- Set up discourser.ai repo structure
- Configure development environment
- **Deliverable:** BMAD documents complete, ready to create stories

*Weeks 2-3: Technical Spike (Jan 11-24)*
- Voice pipeline proof-of-concept (AssemblyAI, Google TTS, Claude)
- Round-trip latency measurement
- Validate <2s latency is achievable
- Identify technical risks/blockers
- **Go/No-Go Gate:** Voice pipeline works acceptably, or pivot approach
- **Decision Point (Jan 24):** Can we achieve acceptable voice conversation quality and latency?

**Phase 2: Core Development (Jan 25 - Mar 14)**

*Weeks 4-6: Voice Conversation Engine (Jan 25 - Feb 14)*
- Production voice pipeline
- Turn-taking detection
- Session state management
- Claude interviewer prompts
- Basic conversation UI
- **Deliverable:** Can have a complete voice conversation with AI
- **Checkpoint (Feb 14):** Does a conversation feel natural enough to be useful?

*Weeks 7-8: User Flows & Settings (Feb 15 - Feb 28)*
- Onboarding flow
- Quick Start path
- MyQueue path (simplified)
- Difficulty configuration
- Audio setup flow
- **Deliverable:** End-to-end user journey works

*Weeks 9-10: Feedback & Polish (Mar 1 - Mar 14)*
- Post-session feedback generation
- Audio playback
- Session history
- Authentication
- Error handling & edge cases
- UI polish pass
- **Deliverable:** MVP feature complete

**Phase 3: Beta (Mar 15 - Apr 11)**

*Week 11: Beta Prep (Mar 15-21)*
- Deploy to production environment
- Beta user recruitment (target: 15-20 users)
- Feedback collection setup
- Analytics/monitoring in place
- **Deliverable:** Beta launch ready

*Beta Launch: March 21, 2025*

*Weeks 12-14: Beta Period (Mar 21 - Apr 11)*
- Monitor usage and errors
- Collect structured feedback
- Fix critical issues
- Iterate based on learnings
- Prepare launch materials
- **Deliverable:** Validated, stable product
- **Go/No-Go Gate (Apr 11):** Is the product ready for public launch?

**Phase 4: Launch (Apr 15)**
- V1 Public Launch: April 15, 2025
- Public announcement
- Landing page live
- Onboarding optimized based on beta
- Support/feedback channels ready

### Timeline Visual

```
Jan         Feb         Mar         Apr
|-----------|-----------|-----------|--
[BMAD][SPIKE][--CORE DEVELOPMENT--][BETA][🚀]
     ^           ^            ^        ^
   Go/No-Go   Checkpoint   Feature   Launch
   (voice)    (quality)   Complete   Gate
```

**Risk Buffers Built In:**
- 1 week between feature complete and beta - Catch-up if development slips
- 3 weeks beta period - Time to fix issues before public
- Scope flexibility in MyQueue path - Can simplify to Quick Start only if needed

---

## Risks and Mitigation

### Critical Risks (Could Kill the Project)

| Risk | Likelihood | Impact | Mitigation Strategy |
|------|-----------|--------|---------------------|
| Voice pipeline latency exceeds 2s | Medium | Critical | Technical spike in weeks 2-3 validates before full build. Test AssemblyAI + Claude + Google TTS chain early. Have fallback providers identified (Deepgram, ElevenLabs). If fundamentally unsolvable, consider async approach (record → process → respond). |
| Claude can't maintain convincing interviewer persona | Medium | Critical | Extensive prompt engineering before building UI. Test 20+ conversation variations. Build in persona reinforcement at turn boundaries. Accept "good enough" vs. perfect - users comparing to nothing, not human coaches. |
| Solo founder burnout / life disruption | Medium | Critical | Sustainable 15-20 hr/week pace (not 40-hr sprints). Tight scope prevents overwhelm. Weekly check-ins with self. Permission to extend timeline vs. push through exhaustion. Build in breaks. |

### High Risks (Would Require Major Adjustment)

| Risk | Likelihood | Impact | Mitigation Strategy |
|------|-----------|--------|---------------------|
| Users won't talk out loud | Low-Medium | High | Position as private/judgment-free from first touchpoint. Beta test in real conditions (not just friends in offices). If barrier is environmental, consider "practice mode" for public spaces in V2. |
| MyShifu codebase harder to adapt than expected | Low-Medium | High | Early architecture review in week 1. Willing to rebuild critical paths rather than force-fit. LangChain memory system is reusable; UI/domain logic is not (expected). |
| Beta user recruitment falls short | Medium | High | Leverage Design Lab network (usability test participants already engaged). Post in relevant communities (UX, job seekers, bootcamp alumni). Target 15-20; would proceed with 10 if needed. |
| API costs exceed budget projections | Low | High | Set hard spending alerts on all API accounts. Monitor weekly during development, daily during beta. Optimize prompts for token efficiency. $3K budget has $1K+ buffer. |

### Medium Risks (Manageable but Annoying)

| Risk | Likelihood | Impact | Mitigation Strategy |
|------|-----------|--------|---------------------|
| Browser audio APIs inconsistent across browsers | Medium | Medium | Test matrix: Chrome, Safari, Firefox, Edge. Document minimum requirements. Graceful error messaging. 80% of users on Chrome/Safari is acceptable for V1. |
| Feedback generation feels generic/unhelpful | Medium | Medium | Design specific feedback rubric. Include concrete examples from user's actual responses. Test feedback quality with beta users explicitly. Iterate prompts based on "was this helpful?" data. |
| Scope creep during development | Medium | Medium | Product Brief and PRD are the contract. Default answer to "should we add X?" is NO. Weekly scope check against original plan. Defer good ideas to V1.5 backlog. |
| Post-session feedback takes too long to generate | Low-Medium | Medium | Target <30s generation time. Show engaging loading state. If slow, consider streaming partial results. Users will wait for quality feedback. |

### What Keeps Me Up at Night

**1. "It feels like talking to a robot"**

The entire value prop depends on the conversation feeling real enough to create productive pressure. If users finish and think "that was nothing like a real interview," we've failed - regardless of how well the tech works.

*What I'm doing about it:* Prompt engineering is a first-class workstream, not an afterthought. Testing conversation quality before building UI. Accepting that V1 won't be perfect but must cross a minimum viability threshold.

**2. Running out of steam at 80%**

Solo projects die in the last mile. The exciting parts (voice integration, seeing it work) come early. The grind (error handling, edge cases, polish) comes late. That's when motivation fails.

*What I'm doing about it:* Realistic timeline with buffers. Scope tight enough to finish. Weekly milestones create momentum. Permission to ship "good enough" vs. perfect.

**3. Building something nobody uses**

The worst outcome isn't technical failure - it's shipping a working product that nobody cares about. All this effort resulting in a portfolio piece that sits unused.

*What I'm doing about it:* Usability testing already validated interest. Beta with real users, not friends. Watching for lukewarm feedback ("it's fine") as a warning sign. Willing to pivot or stop if validation fails.

### Risk Acceptance Statement

**I accept that:**
- V1 will have rough edges and won't be perfect
- Some users will have technical issues I can't predict
- The conversation quality will be "good enough," not "indistinguishable from human"
- Timeline may slip by 2-4 weeks and that's okay
- Some assumptions will prove wrong and require adjustment

**I do not accept:**
- Shipping something that doesn't work end-to-end
- Burning out and abandoning the project
- Ignoring user feedback that contradicts my assumptions
- Scope creeping past what's achievable

---

## Next Steps

1. Create Product Requirements Document (PRD) - `/prd`
2. Create Architecture document - `/architecture`
3. Create development stories - `/sprint-planning`

---

**This document was created using BMAD Method v6 - Phase 1 (Analysis)**

*To continue: Run `/workflow-status` to see your progress and next recommended workflow.*
