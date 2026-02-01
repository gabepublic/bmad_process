# System Architecture

**Date:** 2026-01-31
**Architect:** willstreeter
**Version:** 1.0
**Project Type:** web-app
**Project Level:** 2
**Status:** Draft

---

## Document Overview

This document defines the system architecture for discourser.ai. It provides the technical blueprint for implementation, addressing all functional and non-functional requirements from the PRD.

**Related Documents:**
- Product Requirements Document: docs/planning-artifacts/prd-discourser-ai-2026-01-04.md
- Product Brief: docs/planning-artifacts/product-brief-discourser-ai-2026-01-03.md

---

## Executive Summary

Discourser.AI is a voice-first AI platform for interview practice. The system enables users to have realistic, real-time voice conversations with an AI interviewer, receive immediate feedback, and track their progress over time.

**Key Architectural Characteristics:**
- **Pattern**: Modular Monolith with Event-Driven Voice Pipeline
- **Core Technology**: Next.js 16 (frontend + backend), Supabase (database + auth), three external AI APIs (AssemblyAI STT, Claude LLM, Google TTS)
- **UI Framework**: @discourser/design-system (PandaCSS + Ark UI + M3 tokens)
- **Critical Performance Target**: <2s voice pipeline latency (make-or-break requirement)
- **Scale Target**: 15-20 concurrent beta users, scalable to 100-500 post-launch
- **Deployment**: Vercel serverless with WebSocket voice server
- **Budget**: $3,000 API costs through V1 launch (April 15, 2026)

**Architecture validates:**
- ✓ All 15 Functional Requirements addressable
- ✓ All 13 Non-Functional Requirements met with defined solutions
- ✓ Clear implementation path for 4 epics (19-29 estimated stories)
- ✓ Pragmatic trade-offs appropriate for Level 2 project with solo founder

---

## Architectural Drivers

These requirements heavily influence architectural decisions:

1. **NFR-001: Voice Pipeline Latency <2s** (Make-or-break)
   - **Impact**: Requires real-time streaming architecture, optimized API orchestration, minimal processing overhead
   - **Criticality**: Entire value proposition fails if latency exceeds 2s

2. **NFR-003: Zero Crashes During Conversation**
   - **Impact**: Requires robust session state management, fault tolerance, graceful error handling
   - **Criticality**: Crashed sessions destroy user trust

3. **NFR-005: GDPR/CCPA Compliance**
   - **Impact**: Requires privacy-first data architecture with consent management, data deletion, and export capabilities
   - **Criticality**: Legal compliance mandatory for EU/California users

4. **NFR-012: API Budget $3K Total**
   - **Impact**: Requires cost-efficient architecture with monitoring, alerts, and spend tracking
   - **Criticality**: Budget overrun could force project shutdown before validation

5. **NFR-013: Graceful Degradation**
   - **Impact**: Requires fault-tolerant integration architecture with timeouts, retry logic, circuit breakers
   - **Criticality**: Dependent on 3 external APIs - one failure shouldn't create terrible UX

6. **External API Integration (Cross-cutting)**
   - **Impact**: Critical-path dependencies on AssemblyAI (STT), Claude (LLM), Google TTS require resilient integration layer
   - **Criticality**: All three APIs must work together in real-time pipeline

---

## System Overview

### High-Level Architecture

**Pattern:** Modular Monolith with Event-Driven Voice Pipeline

**Rationale:**
- **Modular Monolith**: Appropriate for Level 2 project (19-29 stories), simple deployment, clear module boundaries, easy for solo founder to maintain
- **Event-Driven Voice Pipeline**: Real-time streaming requirements demand event-driven architecture for STT → LLM → TTS orchestration
- **Single Deployment**: Next.js application deployed to Vercel, reduces operational complexity
- **Module Boundaries**: Clear separation allows future extraction to microservices if needed (Level 3+)

**Main System Components:**

1. **Next.js Frontend Module**
   - User interface (React 19 components via @discourser/design-system)
   - Browser audio capture (MediaRecorder API)
   - Real-time audio playback
   - Session state display

2. **API Gateway Layer** (Next.js API Routes)
   - RESTful endpoints for CRUD operations
   - Authentication middleware (Supabase Auth)
   - Request validation and routing
   - Rate limiting

3. **Voice Pipeline Module** (Core Real-Time Engine)
   - Audio stream orchestrator
   - STT integration (AssemblyAI WebSocket)
   - LLM conversation logic (Claude API)
   - TTS integration (Google Cloud TTS streaming)
   - Sub-2s latency optimization

4. **Session Manager Module**
   - Session state persistence
   - Conversation history tracking
   - Crash recovery mechanisms
   - Session metadata management

5. **External Integration Layer**
   - AssemblyAI adapter (STT)
   - Claude API adapter (LLM)
   - Google TTS adapter (voice synthesis)
   - Retry logic and circuit breakers
   - Cost tracking per API call

6. **Data Layer** (Supabase Integration)
   - User authentication (Supabase Auth)
   - Database repositories (PostgreSQL)
   - File storage (audio recordings)
   - Privacy controls (GDPR/CCPA)

### Architecture Diagram

```
User Browser
    ↓ (MediaRecorder captures audio)
Frontend Module (@discourser/design-system UI)
    ↓ (WebSocket streaming)
Voice Pipeline Module
    ↓ (streaming audio chunks)
AssemblyAI (STT)
    ↓ (transcribed text)
Claude API (LLM)
    ↓ (AI response text)
Google TTS (Voice synthesis)
    ↓ (audio stream)
Frontend Module
    ↓ (Audio playback)
User Browser

[Parallel: Session Manager persists state to Supabase]
```

**Data Flow:**
- **Write Path**: Audio → STT → Transcript → LLM → Response → TTS → Audio → User
- **Read Path**: User queries history → API Routes → Session Manager → Supabase → Response
- **State Management**: Real-time session state in memory, persisted to Supabase every 5s and on key events

### Architectural Pattern

**Pattern:** Modular Monolith with Event-Driven Voice Pipeline

**Rationale:** Modular Monolith provides simplicity appropriate for Level 2 project with solo founder, while Event-Driven Voice Pipeline enables real-time streaming requirements for <2s latency target. Clear module boundaries allow future extraction to microservices if scale demands.

---

## Technology Stack

### Frontend

**Choice:** Next.js 16.x with React 19, TypeScript, PandaCSS + Ark UI via @discourser/design-system

**Rationale:**
- **Next.js 16**: Current LTS version (October 2025), Turbopack stable by default, Cache Components for explicit caching control, DevTools MCP for AI-assisted debugging
- **React 19.2**: Required by @discourser/design-system peer dependencies, includes View Transitions and useEffectEvent hooks
- **Turbopack**: Default bundler - 5-10x faster Fast Refresh, 2-5x faster builds (critical for solo founder productivity)
- **TypeScript**: Type safety for maintainability (NFR-011)
- **PandaCSS**: Zero-runtime CSS-in-JS, design token-first approach, M3 token integration, superior DX for token-based design systems
- **Ark UI**: Headless, accessible component primitives (WAI-ARIA compliant), pairs with PandaCSS recipes
- **@discourser/design-system**: Internal NPM package providing M3 design tokens, component recipes, and pre-built accessible components

**Next.js 16 Considerations:**
- `proxy.ts` replaces `middleware.ts` for network boundary clarity
- Node.js 20.9.0+ required (ensure development environment matches)
- Cache Components model for explicit caching (replaces implicit App Router caching)
- Turbopack is default - no webpack config needed unless custom requirements
- DevTools MCP available for AI-assisted debugging

**Styling & UI Architecture:**
- **Styling:** Tailwind CSS (utility-first)
- **UI System:** shadcn/ui
- **Rules:**

  - No inline styles
  - Styling via composition, not overrides
  - Shared tokens via Tailwind config
  - PostCSS for CSS processing

#### Component Structure
- `/components/ui` → primitives
- `/components/forms` → form compositions
- `/components/layout` → structural components

### Backend

**Choice:** Next.js API Routes with TypeScript

**Rationale:**
- Unified codebase (frontend + backend in single repo)
- Serverless functions on Vercel (auto-scaling, no infrastructure management)
- TypeScript end-to-end type safety
- Simple deployment model (git push → deploy)
- Appropriate for Level 2 project scale

**Trade-offs:**
- ✓ Gain: Simple deployment, no separate backend to manage, cost-efficient
- ✗ Lose: Vercel function timeout limits (10s hobby, 60s pro), vendor lock-in

### Database

**Choice:** Supabase (PostgreSQL) with Row Level Security

**Rationale:**
- **Already committed** in PRD
- PostgreSQL reliability for relational data (users, sessions, conversations)
- Built-in authentication (NFR-006: auth security)
- Row Level Security for privacy (NFR-005: GDPR/CCPA)
- Real-time subscriptions if needed for future features
- Generous free tier aligns with budget constraints

**Schema Design:**
- Relational model: Users → Sessions → Conversations → Messages
- JSONB for flexible session metadata
- Indexed queries for session history retrieval

**Trade-offs:**
- ✓ Gain: Managed service, built-in auth, RLS for privacy, cost-effective
- ✗ Lose: Vendor lock-in, limited control over infrastructure

### Infrastructure

**Hosting:** Vercel (Next.js Platform)

**Rationale:**
- **Already committed** in PRD
- Optimized for Next.js (framework creators)
- Edge network reduces latency globally
- Automatic scaling for traffic spikes
- Generous hobby tier, $20/month pro if needed
- Built-in analytics and monitoring

**File Storage:** Supabase Storage

**Rationale:**
- Integrated with Supabase database
- RLS for privacy controls
- CDN for fast audio playback
- Cost-effective for audio file storage

**Trade-offs:**
- ✓ Gain: Zero infrastructure management, auto-scaling, excellent DX
- ✗ Lose: Vendor lock-in, function timeout constraints

### Third-Party Services

| Service | Purpose | Cost Structure |
|---------|---------|----------------|
| AssemblyAI | Speech-to-Text | ~$0.15/hour streaming |
| Anthropic Claude | LLM Conversation | ~$3-15 per million tokens |
| Google Cloud TTS | Voice Synthesis | ~$16 per million characters |
| Supabase | Database + Auth + Storage | Free tier → $25/month |
| Vercel | Hosting + Deployment | Free tier → $20/month |
| Sentry | Error Tracking | Free tier (5K events/month) |

**Total Estimated Monthly Cost (Beta Phase):**
- Infrastructure: $0-45/month (likely free tier)
- API Usage: Variable based on session volume (~$100-500 for 100-200 sessions)
- **Total Budget**: $3,000 through April 15, 2026 ✓

**Voice Pipeline Stack:**

**Speech-to-Text:** AssemblyAI Real-Time API
- WebSocket streaming for real-time transcription
- Industry-leading accuracy (WER <15% benchmark meets NFR-008)
- Cost: ~$0.15/hour, budget-friendly for beta

**Conversation AI:** Claude 3.5 Sonnet (Anthropic API)
- Superior conversation quality for interview scenarios
- Fast response times (<2s typical)
- Cost: ~$3 per million input tokens, $15 per million output tokens

**Text-to-Speech:** Google Cloud TTS (Chirp 3 HD)
- Natural-sounding voices (critical for realistic interviews)
- Streaming support reduces latency
- Cost: ~$16 per million characters

### Development & Deployment

**Version Control:** Git + GitHub

**CI/CD:** GitHub Actions → Vercel

**Pipeline:**
```
git push → GitHub
    ↓
GitHub Actions
    ↓ (run tests, linting)
Vercel Preview Deploy (PRs)
    ↓ (merge to main)
Vercel Production Deploy
```

**Testing:**
- **Unit Tests:** Jest + React Testing Library
- **Integration Tests:** Playwright for E2E browser testing
- **Performance Tests:** Lighthouse CI, custom latency monitoring

**Monitoring & Logging:**
- **Application Monitoring:** Vercel Analytics
- **Error Tracking:** Sentry (free tier)
- **API Cost Tracking:** Custom dashboard (Supabase + daily cron job)
- **Latency Monitoring:** Custom instrumentation for NFR-001 validation

---

## System Components

### Component 1: Frontend Module

**Purpose:** User interface for session configuration, audio capture, real-time conversation, and feedback display

**Responsibilities:**
- Render UI components (onboarding, session config, conversation interface, feedback, history)
- Capture audio from user microphone (MediaRecorder API)
- Play AI voice responses (Web Audio API)
- Display real-time conversation transcript
- Manage client-side session state
- Handle audio setup and permissions

**Interfaces:**
- **Input**: User interactions (clicks, form inputs, voice)
- **Output**: Visual UI, audio playback
- **API Communication**: REST endpoints (session CRUD), WebSocket (real-time voice pipeline)

**Dependencies:**
- API Gateway Layer (authentication, session data)
- Voice Pipeline Module (WebSocket connection for audio streaming)
- Browser APIs: MediaRecorder, getUserMedia, Web Audio API

**FRs Addressed:**
- FR-001: User onboarding flow
- FR-002: Authentication UI
- FR-003: Audio setup testing
- FR-004: Session configuration UI
- FR-010: Quick Start vs. Guided Setup
- FR-011: Difficulty selection
- FR-013: Feedback display
- FR-014: Audio playback
- FR-015: Session history

**Key Implementation Notes:**
- React 19 components with TypeScript strict mode
- **Styling:** Tailwind CSS (utility-first)
- Client-side state management (React Context or Zustand)
- Progressive enhancement for audio features
- Browser compatibility checks (NFR-007)

**Component Strategy:**
- **Styling:** Tailwind CSS (utility-first)
- **UI System:** shadcn/ui

---

### Component 2: API Gateway Layer

**Purpose:** Single entry point for all client HTTP requests, handles authentication, validation, and routing

**Responsibilities:**
- User authentication and authorization (Supabase Auth integration)
- Request validation and sanitization
- Rate limiting per user (prevent API abuse)
- Route requests to appropriate backend modules
- Error handling and standardized response formatting
- CORS configuration
- Session token management

**Interfaces:**
- **REST API Endpoints**:
  - `POST /api/auth/signup` - User registration
  - `POST /api/auth/login` - User login
  - `GET /api/sessions` - List user sessions
  - `POST /api/sessions` - Create new session
  - `GET /api/sessions/{id}` - Get session details
  - `DELETE /api/sessions/{id}` - Delete session
  - `GET /api/feedback/{sessionId}` - Get session feedback
  - `GET /api/user/profile` - Get user profile
  - `PATCH /api/user/profile` - Update profile

**Dependencies:**
- Supabase Auth (authentication)
- Session Manager Module (business logic)
- Data Layer (persistence)

**FRs Addressed:**
- FR-001: User onboarding
- FR-002: Authentication
- All CRUD operations for sessions and feedback

**Key Implementation Notes:**
- Next.js API Routes (serverless functions)
- JWT token validation middleware
- Rate limiting: 100 requests/minute per user
- Input validation with Zod schemas

---

### Component 3: Voice Pipeline Module

**Purpose:** Core real-time engine orchestrating audio streaming through STT → LLM → TTS pipeline with <2s latency

**Responsibilities:**
- Accept audio stream from frontend via WebSocket
- Forward audio to AssemblyAI for real-time transcription
- Process transcribed text through Claude for AI responses
- Convert AI text responses to speech via Google TTS
- Stream audio back to frontend
- Maintain conversation context across turns
- Track latency at each pipeline stage
- Handle pipeline failures gracefully
- Implement timeout and retry logic

**Interfaces:**
- **WebSocket**: `/ws/voice-session/{sessionId}`
  - Input: Binary audio chunks from browser
  - Output: Binary audio chunks (TTS response), JSON transcript updates
- **Internal Events**:
  - `audio_chunk_received`
  - `transcript_updated`
  - `llm_response_generated`
  - `tts_audio_ready`

**Dependencies:**
- External Integration Layer (AssemblyAI, Claude, Google TTS adapters)
- Session Manager Module (persist conversation turns)
- Cost tracking service (log API usage)

**FRs Addressed:**
- FR-005: Real-time speech-to-text
- FR-006: AI voice responses (TTS)
- FR-007: Claude conversation logic
- FR-008: Conversation context management
- FR-009: 10-15 minute session duration

**Key Implementation Notes:**
- WebSocket server (Next.js custom server or separate Node process)
- Streaming architecture: pipeline each audio chunk without buffering entire conversation
- Latency instrumentation at each stage (VAD → STT → LLM → TTS → playback)
- Circuit breaker pattern for external API failures
- Conversation memory using Claude's context window (up to 200K tokens)

**Critical Path for NFR-001:**
```
User stops speaking (VAD detects silence)
    ↓ <100ms
AssemblyAI final transcript
    ↓ <500ms
Claude API response
    ↓ <800ms
Google TTS first audio chunk
    ↓ <200ms
Frontend playback starts
    ↓ <400ms streaming continues
Total: <2000ms
```

---

### Component 4: Session Manager Module

**Purpose:** Manage session lifecycle, state persistence, and crash recovery

**Responsibilities:**
- Create new session with user configuration
- Track session state (not_started, in_progress, completed, failed)
- Persist conversation turns in real-time
- Handle session pause/resume
- Implement crash recovery (restore session state on browser refresh)
- Calculate session statistics (duration, turn count, etc.)
- Trigger feedback generation after session ends
- Enforce session limits (max duration, max turns)

**Interfaces:**
- **Internal API**:
  - `createSession(userId, config): SessionId`
  - `updateSessionState(sessionId, state): void`
  - `persistConversationTurn(sessionId, turn): void`
  - `getSessionState(sessionId): SessionState`
  - `endSession(sessionId): void`
  - `generateFeedback(sessionId): Feedback`

**Dependencies:**
- Data Layer (Supabase persistence)
- Voice Pipeline Module (receives conversation turns)
- Feedback Generator (Claude API for post-session analysis)

**FRs Addressed:**
- FR-012: Session state persistence
- FR-013: Post-session feedback generation
- FR-015: Session history

**Key Implementation Notes:**
- In-memory session state cache (Redis or local Map for beta)
- Persist to Supabase every 5 seconds + on critical events
- Session recovery: check database on page load, restore if in_progress
- NFR-003 compliance: zero data loss on crash

---

### Component 5: External Integration Layer

**Purpose:** Abstraction layer for all external API integrations with resilience patterns

**Responsibilities:**
- **AssemblyAI Adapter**:
  - WebSocket connection management
  - Real-time audio streaming
  - Transcript parsing and normalization
  - Connection retry on disconnect

- **Claude API Adapter**:
  - Conversation context building
  - API request formatting
  - Response parsing
  - Retry logic for transient failures

- **Google TTS Adapter**:
  - Text-to-speech synthesis
  - Audio format conversion
  - Streaming audio chunks
  - Voice configuration (persona, speed, pitch)

- **Cross-Cutting Concerns**:
  - Timeout enforcement (5s STT, 10s Claude, 5s TTS initial targets)
  - Exponential backoff retry (3 attempts)
  - Circuit breaker pattern (fail fast after 5 consecutive failures)
  - API cost tracking per call
  - Request/response logging for debugging

**Interfaces:**
- **AssemblyAI Adapter**:
  - `streamAudio(audioChunk): Promise<void>`
  - `onTranscript(callback): void`
  - `disconnect(): void`

- **Claude Adapter**:
  - `generateResponse(context, userMessage): Promise<string>`
  - `buildConversationContext(turns): ClaudeContext`

- **Google TTS Adapter**:
  - `synthesizeSpeech(text, voiceConfig): Promise<AudioStream>`

**Dependencies:**
- External APIs: AssemblyAI, Anthropic Claude, Google Cloud TTS
- Cost Tracker (log usage)
- Error Logger (Sentry)

**FRs Addressed:**
- FR-005: STT integration
- FR-006: TTS integration
- FR-007: LLM integration

**Key Implementation Notes:**
- Adapter pattern for easy testing (mock adapters for local dev)
- NFR-013 compliance: graceful degradation on API failures
- NFR-012 compliance: track API costs per session
- Timeout values are initial targets, tunable during technical spike

---

### Component 6: Data Layer

**Purpose:** Database access, authentication, and file storage via Supabase

**Responsibilities:**
- User authentication (signup, login, session management)
- Database CRUD operations
- Row Level Security enforcement (GDPR/CCPA privacy)
- Audio file storage (session recordings)
- Database schema migrations
- Query optimization and indexing

**Database Schema:**

**Users Table:**
```sql
users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP,
  onboarding_completed BOOLEAN,
  privacy_consent BOOLEAN
)
```

**Sessions Table:**
```sql
sessions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  status TEXT (not_started, in_progress, completed, failed),
  difficulty TEXT (easy, medium, hard),
  role TEXT (user-specified interview role),
  duration_seconds INT,
  turn_count INT,
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  metadata JSONB,
  created_at TIMESTAMP
)
```

**Conversations Table:**
```sql
conversations (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES sessions(id),
  turn_number INT,
  speaker TEXT (user, ai),
  transcript TEXT,
  audio_url TEXT,
  timestamp TIMESTAMP
)
```

**Feedback Table:**
```sql
feedback (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES sessions(id) UNIQUE,
  overall_assessment TEXT,
  strengths JSONB,
  areas_for_improvement JSONB,
  specific_feedback JSONB,
  generated_at TIMESTAMP
)
```

**API Cost Tracking Table:**
```sql
api_costs (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES sessions(id),
  service TEXT (assemblyai, claude, google_tts),
  units NUMERIC,
  estimated_cost NUMERIC,
  logged_at TIMESTAMP
)
```

**Interfaces:**
- **Repository Pattern**:
  - `UserRepository`: CRUD for users
  - `SessionRepository`: CRUD for sessions
  - `ConversationRepository`: CRUD for conversation turns
  - `FeedbackRepository`: CRUD for feedback
  - `CostRepository`: Log and query API costs

**Dependencies:**
- Supabase (PostgreSQL database, Auth, Storage)

**FRs Addressed:**
- FR-002: User authentication
- FR-012: Session persistence
- FR-013: Feedback storage
- FR-014: Audio file storage
- FR-015: Session history retrieval

**Key Implementation Notes:**
- Row Level Security: users can only access their own data
- Indexes: `sessions.user_id`, `conversations.session_id`, `feedback.session_id`
- GDPR compliance: user can delete all sessions and audio files
- Audio storage: Supabase Storage with presigned URLs (1-hour expiry)

---

## Data Architecture

### Data Model

**Core Entities and Relationships:**

1. **User** (1) → (many) **Sessions**
   - One user can have multiple practice sessions
   - Cardinality: 1:N

2. **Session** (1) → (many) **Conversations**
   - One session contains multiple conversation turns
   - Cardinality: 1:N (typically 4-6 turns per 10-15 min session)

3. **Session** (1) → (one) **Feedback**
   - One session has one feedback record
   - Cardinality: 1:1

4. **Session** (1) → (many) **APICosts**
   - One session generates multiple API cost entries (one per external API call)
   - Cardinality: 1:N

**Entity Details:**

**User Entity:**
```
User {
  id: UUID (PK)
  email: string (unique)
  created_at: timestamp
  onboarding_completed: boolean
  privacy_consent: boolean
}
```

**Session Entity:**
```
Session {
  id: UUID (PK)
  user_id: UUID (FK → User)
  status: enum (not_started, in_progress, completed, failed)
  difficulty: enum (easy, medium, hard)
  role: string (e.g., "Software Engineer", "Product Manager")
  duration_seconds: int
  turn_count: int
  started_at: timestamp
  completed_at: timestamp
  metadata: jsonb (flexible config: company, interview_type, etc.)
}
```

**Conversation Entity:**
```
Conversation {
  id: UUID (PK)
  session_id: UUID (FK → Session)
  turn_number: int (1, 2, 3...)
  speaker: enum (user, ai)
  transcript: text
  audio_url: string (Supabase Storage URL)
  timestamp: timestamp
}
```

**Feedback Entity:**
```
Feedback {
  id: UUID (PK)
  session_id: UUID (FK → Session, unique)
  overall_assessment: text
  strengths: jsonb (array of strength items)
  areas_for_improvement: jsonb (array of improvement items)
  specific_feedback: jsonb (structured feedback by question)
  generated_at: timestamp
}
```

### Database Design

**Normalization:** Third Normal Form (3NF)
- Eliminates data redundancy
- Separate tables for users, sessions, conversations, feedback
- Appropriate for transactional workload

**Indexes:**
```sql
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_status ON sessions(status);
CREATE INDEX idx_conversations_session_id ON conversations(session_id);
CREATE INDEX idx_feedback_session_id ON feedback(session_id);
CREATE INDEX idx_api_costs_session_id ON api_costs(session_id);
CREATE INDEX idx_api_costs_logged_at ON api_costs(logged_at);
```

**Row Level Security (RLS) Policies:**
```sql
-- Users can only see their own sessions
CREATE POLICY user_sessions_policy ON sessions
  FOR ALL USING (auth.uid() = user_id);

-- Users can only see conversations for their sessions
CREATE POLICY user_conversations_policy ON conversations
  FOR ALL USING (
    session_id IN (SELECT id FROM sessions WHERE user_id = auth.uid())
  );
```

**Data Retention:**
- **User data**: Retained until user deletes account (GDPR right to erasure)
- **Session data**: Retained indefinitely unless user deletes
- **Audio files**: Retained for 90 days, then archived or deleted based on user preference
- **API cost logs**: Retained for 1 year for budgeting analysis

### Data Flow

**Write Path (Session Creation & Execution):**

1. **User starts session:**
   ```
   Frontend → API Gateway (/api/sessions POST)
     → Session Manager (createSession)
     → Data Layer (insert into sessions table)
     → Return session_id to frontend
   ```

2. **Real-time conversation turns:**
   ```
   Voice Pipeline receives audio
     → STT → LLM → TTS
     → Session Manager (persistConversationTurn)
     → Data Layer (insert into conversations table)
     → Supabase Storage (upload audio file)
   ```

3. **Session completion:**
   ```
   User ends session
     → Session Manager (endSession)
     → Update sessions.status = 'completed'
     → Trigger feedback generation
     → Insert into feedback table
   ```

**Read Path (Session History & Playback):**

1. **User views session history:**
   ```
   Frontend → API Gateway (/api/sessions GET)
     → Session Manager (getUserSessions)
     → Data Layer (SELECT * FROM sessions WHERE user_id = ?)
     → Return sessions array to frontend
   ```

2. **User views session details:**
   ```
   Frontend → API Gateway (/api/sessions/{id} GET)
     → Session Manager (getSessionDetails)
     → Data Layer (JOIN sessions, conversations, feedback)
     → Return full session data
   ```

**Caching Strategy:**

**V1 (Beta):** Minimal caching to reduce complexity
- **Browser cache**: Session list (5 min TTL)
- **No server-side cache**: Database queries fast enough for beta volume

---

## API Design

### API Architecture

**Protocol:** REST API with JSON payloads
- **Rationale**: Simple, well-understood, sufficient for CRUD operations and session management
- **WebSocket**: Separate WebSocket endpoint for real-time voice pipeline
- **Future consideration**: GraphQL if frontend data fetching becomes complex

**Versioning Strategy:** URL path versioning
- Format: `/api/v1/{resource}`
- V1 locked for beta, V2 introduced for breaking changes post-launch

**Response Format:**
```json
{
  "success": true,
  "data": { ... },
  "error": null
}
```

**Authentication Method:**
- **Supabase Auth**: JWT tokens in `Authorization: Bearer <token>` header
- Token refresh: 1-hour access token, 30-day refresh token
- Token validation middleware on all protected endpoints

### Endpoints

#### Authentication & User Management

**POST /api/v1/auth/signup**
- User registration (email + password + privacy_consent)
- Returns JWT access token + refresh token

**POST /api/v1/auth/login**
- User login (email + password)
- Returns JWT access token + refresh token

**POST /api/v1/auth/logout**
- Invalidate user session

**GET /api/v1/user/profile**
- Get current user profile

**PATCH /api/v1/user/profile**
- Update user profile (onboarding_completed)

**DELETE /api/v1/user/account**
- Delete user account and all data (GDPR compliance)

#### Session Management

**GET /api/v1/sessions**
- List user's practice sessions (paginated, 20 per page)
- Query params: page, limit, status filter

**POST /api/v1/sessions**
- Create new practice session (difficulty, role, metadata)
- Returns session_id + WebSocket URL

**GET /api/v1/sessions/{sessionId}**
- Get session details including full conversation transcript

**DELETE /api/v1/sessions/{sessionId}**
- Delete session and all associated data

#### Feedback

**GET /api/v1/feedback/{sessionId}**
- Get AI-generated feedback for completed session

#### Audio Setup

**POST /api/v1/audio/test**
- Test audio setup (echo test)
- Returns quality score and message

#### Cost Monitoring (Admin)

**GET /api/v1/admin/costs**
- Get API cost summary (total, by service, budget remaining)
- Query params: start_date, end_date, group_by

#### WebSocket

**WS /ws/voice-session/{sessionId}**
- Real-time voice conversation pipeline
- Client → Server: audio chunks (binary)
- Server → Client: transcript updates, AI audio (binary)

### Authentication & Authorization

**Authentication Flow:**
1. User signup/login → Supabase Auth validates → Returns JWT tokens
2. Authenticated requests include `Authorization: Bearer <access_token>` header
3. API Gateway middleware validates JWT signature and expiry
4. Token refresh via `/api/v1/auth/refresh` endpoint

**Authorization Rules:**
- Users can only access their own sessions (enforced by RLS + API layer)
- Session ownership verified before any session operation
- Admin endpoints require `is_admin` flag

**Rate Limiting:**
- 100 requests/minute for API endpoints
- 1 active WebSocket connection per user
- 10 new sessions per day (prevent abuse)

---

## Non-Functional Requirements Coverage

### NFR-001: Performance - Voice Pipeline Latency

**Requirement:** API response time < 2s for 95% of requests (measured from VAD end-of-speech to first audio byte of AI response)

**Architecture Solution:**
1. **Streaming Architecture**: WebSocket eliminates HTTP overhead, audio chunks streamed immediately
2. **Pipeline Optimization**: VAD (100ms) → STT (500ms) → Claude (800ms) → TTS (200ms) → Playback (400ms) = 2000ms total
3. **Latency Reduction**: Vercel Edge deployment, parallel API calls, minimize processing

**Implementation Notes:**
- Instrument each pipeline stage with timestamps
- Log p50, p95, p99 latency metrics
- Technical spike (Jan 11-24) validates achievability

**Validation:**
- Load testing: 20 concurrent conversations, measure p95 latency
- Success metric: p95 < 2000ms for 95% of beta sessions

---

### NFR-002: Performance - Streaming Feedback

**Requirement:** Feedback starts rendering within 5 seconds of session end, complete within 30 seconds

**Architecture Solution:**
1. Session completion triggers immediate Claude API call
2. Claude streaming mode: first tokens arrive within 2-3s
3. Frontend renders incrementally as feedback streams

**Validation:**
- Measure time-to-first-byte and time-to-complete
- Success metric: 95% meet 5s/30s targets

---

### NFR-003: Reliability - Zero Crashes

**Requirement:** Active conversation sessions must not crash, freeze, or lose state

**Architecture Solution:**
1. Session state persisted every 5 seconds + on key events
2. Crash recovery: restore from database on browser refresh
3. Try-catch blocks, WebSocket reconnection (3 retries)
4. Atomic database transactions

**Validation:**
- Chaos testing: random disconnects, browser refresh
- Success metric: Zero data loss in beta testing

---

### NFR-004: Reliability - First-Time Success Rate

**Requirement:** 90% of new users complete first session without errors

**Architecture Solution:**
1. Audio setup wizard with browser compatibility check
2. Clear error messages with recovery steps
3. Quick Start path with minimal configuration
4. Graceful degradation if setup fails

**Validation:**
- Beta testing: track completion rate per onboarding step
- Success metric: 90% complete first session without support

---

### NFR-005: Security - User Data Privacy (GDPR/CCPA)

**Requirement:** Compliance with GDPR (EU users) and CCPA (California users)

**Architecture Solution:**
1. Privacy consent during signup
2. Data access rights: export API, account deletion API
3. Row Level Security prevents unauthorized access
4. 90-day audio retention, user-configurable

**Validation:**
- Legal review of privacy policy
- Test data export/deletion
- Success metric: Zero compliance complaints

---

### NFR-006: Security - Authentication Security

**Requirement:** Follow security best practices for authentication

**Architecture Solution:**
1. Supabase Auth: bcrypt password hashing, JWT tokens
2. HTTPS everywhere (TLS 1.3)
3. Security headers (X-Frame-Options, CSP, HSTS)
4. Rate limiting on login endpoint

**Validation:**
- Security audit (OWASP ZAP)
- Penetration testing
- Success metric: Zero auth vulnerabilities

---

### NFR-007: Compatibility - Browser Support

**Requirement:** Support Chrome, Safari, Firefox, Edge (80% on Chrome/Safari acceptable)

**Architecture Solution:**
1. Browser capability detection (MediaRecorder, WebSocket)
2. Graceful degradation with clear error messages
3. E2E tests on all 4 browsers (latest 2 versions)

**Validation:**
- E2E tests pass on all browsers
- Success metric: 95% beta users complete session on their browser

---

### NFR-008: Usability - Audio Quality / STT Accuracy

**Requirement:** Word Error Rate (WER) < 15% for clear speech in quiet environment

**Architecture Solution:**
1. AssemblyAI real-time API (published benchmarks < 10% WER)
2. Audio level indicator for setup validation
3. Log confidence scores, alert if quality poor

**Validation:**
- Manual WER measurement on beta sessions
- Success metric: WER < 15% for 90% of sessions

---

### NFR-009: Usability - No Instructions Required

**Requirement:** New users complete first session without external instructions

**Architecture Solution:**
1. Self-explanatory UI (clear labels, tooltips, progress indicators)
2. Quick Start: 3 clicks to start session
3. In-app guidance, contextual help

**Validation:**
- Beta user surveys: "Did you need help?"
- Success metric: 90% say "No"

---

### NFR-010: Scalability - Beta User Capacity

**Requirement:** Support 15-20 concurrent beta users without performance degradation

**Architecture Solution:**
1. Vercel serverless auto-scaling
2. Supabase: 500 concurrent connections (20 users = ~40 connections)
3. External APIs: no rate limit risk at beta scale

**Validation:**
- Load test: 20 concurrent conversations
- Success metric: Zero performance complaints

---

### NFR-011: Maintainability - Code Quality

**Requirement:** TypeScript best practices, well-organized, documented

**Architecture Solution:**
1. TypeScript strict mode, no `any` types
2. Prettier + ESLint, pre-commit hooks
3. JSDoc comments on key functions
4. 70% test coverage target

**Validation:**
- Linting passes, no critical errors
- Success metric: Future Will understands current Will's code

---

### NFR-012: Cost Control - API Budget

**Requirement:** API costs stay within $3,000 total budget through V1 launch

**Architecture Solution:**
1. Cost tracking table logs every API call
2. Daily cron job aggregates costs, sends alerts
3. Budget alerts at 50%, 75%, 90%
4. Circuit breaker at 95% (disable new sessions)

**Validation:**
- Daily cost monitoring
- Success metric: Total cost < $3K by April 15, 2026

---

### NFR-013: Reliability - Graceful Degradation

**Requirement:** System fails gracefully with clear user messaging when external APIs fail

**Architecture Solution:**
1. Timeout handling (5s STT, 10s Claude, 5s TTS - initial targets)
2. Exponential backoff retry (3 attempts)
3. Circuit breaker (fail fast after 5 consecutive failures)
4. User-friendly error messages

**Validation:**
- Chaos testing: mock API failures
- Success metric: Users understand errors and can recover

---

## Security Architecture

### Authentication

**Method:** Supabase Auth (JWT-based)

**User Registration Flow:**
```
User submits signup → Supabase Auth creates user → Password hashed (bcrypt)
  → Returns JWT access token (1-hour) + refresh token (30-day)
```

**Token Validation Middleware:**
- Validates JWT signature and expiry on every request
- Extracts user_id from token payload

**Token Refresh:**
- Access token expires after 1 hour (short-lived)
- Refresh token used to obtain new access token
- Refresh token rotation on refresh (mitigates theft)

### Authorization

**Model:** Role-Based Access Control (RBAC) + Row Level Security (RLS)

**Roles:**
- `user`: Standard user (default)
- `admin`: Admin access to cost dashboard

**Authorization Rules:**
- Users can only access their own data (sessions, conversations, feedback)
- Enforced at database layer (RLS policies) and application layer (ownership checks)

**Permission Matrix:**
| Resource | User (Owner) | Admin |
|----------|--------------|-------|
| Create Session | ✓ | ✓ |
| Read Own Session | ✓ | ✓ |
| Delete Own Session | ✓ | ✓ |
| View Cost Dashboard | - | ✓ |

### Data Encryption

**Encryption at Rest:**
- Database: Supabase PostgreSQL (AES-256)
- File Storage: Supabase Storage (managed encryption)
- Backups: Encrypted (Supabase managed)

**Encryption in Transit:**
- TLS 1.3 for all connections (Vercel enforces HTTPS)
- WSS (secure WebSocket) for voice pipeline
- HTTPS to external APIs

**Key Management:**
- API keys stored as Vercel environment variables
- JWT secret managed by Supabase (auto-rotated)

### Security Best Practices

**Input Validation:**
- Zod schemas for API request validation
- Sanitize user inputs (prevent XSS)
- SQL injection prevention: parameterized queries

**Rate Limiting:**
```
/api/v1/auth/login: 5 requests per 15 minutes (brute force prevention)
/api/v1/sessions: 10 requests per hour
/api/v1/*: 100 requests per hour
```

**Security Headers:**
```javascript
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Content-Security-Policy: default-src 'self'
Strict-Transport-Security: max-age=31536000
```

**Logging & Monitoring:**
- Vercel logs all requests (24-hour retention)
- Sentry error tracking
- Log failed login attempts, unauthorized access

---

## Scalability & Performance

### Scaling Strategy

**V1 Target:** 15-20 concurrent beta users
**V2 Target:** 100-500 users

**Horizontal Scaling:**
- Vercel serverless functions auto-scale
- Each function invocation isolated
- WebSocket servers: single instance (V1), multiple with load balancer (V2)

**Database Scaling:**
- V1: Supabase free tier (500 connections, 500MB storage)
- V2: Upgrade to $25/month tier (10GB storage)
- V3: Read replicas for session history queries

### Performance Optimization

**Frontend:**
- Code splitting (Next.js automatic)
- Dynamic imports for heavy components
- Lazy loading for session history (react-window)
- React Query for client-side caching (5 min TTL)

**Backend:**
- Database query optimization (indexes on user_id, session_id)
- Pagination for session history (20 per page)
- N+1 query prevention (use joins)
- Gzip compression for API responses

**Voice Pipeline:**
- Streaming architecture (no buffering)
- Parallel processing where possible
- Connection pooling for external APIs

**Latency Targets:**
- API endpoints: <200ms (p95)
- Session history: <500ms (p95)
- Voice pipeline: <2000ms (p95) - Critical

### Caching Strategy

**V1 (Minimal):**
- Browser cache: Static assets (1 year), session list (5 min)
- No server-side cache (database fast enough)

**V2 (Future):**
- Redis cache for active session state
- CDN cache for static pages

### Load Balancing

**V1:** Vercel Edge Network distributes requests automatically
**V2:** WebSocket load balancer with sticky sessions if needed

**Health Checks:**
- `/api/health` endpoint checks database and external APIs
- Returns 200 if healthy, 503 if unhealthy

---

## Reliability & Availability

### High Availability Design

**V1 Target:** Best-effort availability (no SLA for beta)
**V2 Target:** 99.5% uptime

**Single Points of Failure:**
1. **Vercel Platform**: Acceptable SPOF (99.99% historical uptime)
2. **Supabase Database**: Acceptable for V1, upgrade to Pro tier for failover (V2)
3. **External APIs**: Circuit breaker pattern, graceful degradation

**Session State Resilience:**
- In-memory state persisted every 5 seconds
- Browser refresh: restore from database
- Data loss: <5 seconds (acceptable)

### Disaster Recovery

**Recovery Objectives:**
- **RPO**: 24 hours (acceptable data loss)
- **RTO**: 2 hours (acceptable downtime)

**Backup Strategy:**
- Database: Daily automated backups (Supabase, 7-day retention)
- Audio files: Supabase Storage (automatically replicated)
- Code: GitHub (primary source of truth)

**Restore Procedures:**
1. Database restore: 10-30 minutes
2. Application re-deployment: 5-10 minutes
3. Total RTO: ~60 minutes

### Backup Strategy

**Automated Backups:**
- Database: Daily (Supabase managed)
- Code: Git commits to GitHub
- Configuration: Environment variables documented

**Data Retention:**
- Database backups: 7 days
- Audit logs: 30 days
- User data: Indefinite (until user deletes)

### Monitoring & Alerting

**Application Monitoring:**
- Vercel Analytics (request volume, response times, error rates)
- Sentry (exception tracking, performance monitoring)
- Custom instrumentation (voice pipeline latency)

**Key Metrics:**
| Metric | Target | Alert Threshold |
|--------|--------|----------------|
| Voice pipeline latency (p95) | <2000ms | >3000ms |
| API error rate | <1% | >5% |
| Daily API cost | $0-10 | >$50 |
| Session success rate | >90% | <80% |

**Alerting:**
- Email alerts for critical errors, cost overruns, health check failures
- V1: Email to founder
- V2: Slack channel if team grows

**Logging:**
- Application logs: Vercel (7-day retention)
- Structured JSON logging for easy parsing
- ERROR/WARN/INFO/DEBUG levels

---

## Integration Architecture

### External Integrations

**AssemblyAI (Speech-to-Text):**
- **Protocol**: WebSocket (real-time streaming)
- **Endpoint**: `wss://api.assemblyai.com/v2/realtime/ws`
- **Authentication**: API key in connection headers
- **Data Flow**: Binary audio chunks → Real-time transcript updates
- **Resilience**: Connection retry (3 attempts), timeout (5s initial target)

**Anthropic Claude (LLM):**
- **Protocol**: HTTPS REST API
- **Endpoint**: `https://api.anthropic.com/v1/messages`
- **Authentication**: API key in `x-api-key` header
- **Data Flow**: Conversation context + user message → AI response (streaming)
- **Resilience**: Retry on 5xx errors (3 attempts), timeout (10s initial target)

**Google Cloud TTS (Voice Synthesis):**
- **Protocol**: HTTPS REST API
- **Endpoint**: `https://texttospeech.googleapis.com/v1/text:synthesize`
- **Authentication**: API key in query params
- **Data Flow**: Text + voice config → Audio stream
- **Resilience**: Retry on 5xx errors (3 attempts), timeout (5s initial target)

**Supabase (Backend Services):**
- **Database**: PostgreSQL via Supabase client (connection pooling)
- **Auth**: Supabase Auth API
- **Storage**: Supabase Storage API for audio files

### Internal Integrations

**Module Communication:**
- Frontend ↔ API Gateway: REST API (HTTPS)
- Frontend ↔ Voice Pipeline: WebSocket (WSS)
- API Gateway → Session Manager: Direct function calls
- Session Manager → Data Layer: Repository pattern
- Voice Pipeline → External Integration Layer: Adapter pattern

### Message/Event Architecture

**Real-Time Events (WebSocket):**
```typescript
// Client → Server
{ type: 'audio_chunk', data: '<base64>', timestamp: 123456 }

// Server → Client
{ type: 'transcript_update', data: { text: '...', is_final: false }}
{ type: 'ai_audio', data: '<base64>' }
{ type: 'error', error: { code: 'STT_TIMEOUT', message: '...' }}
```

**Internal Events:**
- Session lifecycle: `session_created`, `session_started`, `session_completed`
- Conversation turns: `turn_persisted`, `feedback_generated`
- Cost tracking: `api_call_logged`

---

## Development Architecture

### Code Organization

```
discourser.ai/
├── src/
│   ├── components/          # React UI components (using @discourser/design-system)
│   ├── pages/               # Next.js pages + API routes
│   ├── modules/             # Business logic
│   │   ├── voice-pipeline/
│   │   ├── session-manager/
│   │   └── external-integrations/
│   ├── lib/                 # Shared utilities
│   └── types/               # TypeScript types
├── tests/                   # Unit, integration, E2E tests
├── docs/                    # Documentation
└── .github/workflows/       # CI/CD
```

### Module Structure

**Module Boundaries:**
- **Components**: Presentational UI only (uses @discourser/design-system)
- **Pages**: Routing and data fetching
- **Modules**: Core business logic (testable in isolation)
- **Lib**: Shared utilities

**Naming Conventions:**
- Files: kebab-case
- Components: PascalCase
- Functions: camelCase
- Types: PascalCase
- Constants: UPPER_SNAKE_CASE

### Testing Strategy

**Testing Pyramid:**
```
      E2E Tests (10%)
   Integration Tests (30%)
     Unit Tests (60%)
```

**Coverage Target:** 70% overall

**Unit Tests (Jest):**
- Business logic modules
- Utility functions
- React component logic

**Integration Tests (Supertest):**
- API endpoints (request → response)
- Database interactions

**E2E Tests (Playwright):**
- Critical user flows (signup → session → feedback)
- Browser compatibility (Chrome, Safari, Firefox, Edge)

### CI/CD Pipeline

**GitHub Actions Workflow:**
```yaml
1. Lint & Type Check (2 min)
2. Unit Tests (3 min)
3. Integration Tests (5 min)
4. E2E Tests (10 min)
5. Deploy (5 min)
Total: ~25 minutes
```

**Deployment Strategy:**
- Pull Request: Run tests, deploy preview
- Merge to `develop`: Deploy to staging
- Merge to `main`: Deploy to production

---

## Deployment Architecture

### Environments

**Local Development:**
- `.env.local` with dev credentials
- Mock external APIs for offline dev

**Staging:**
- `discourser-staging.vercel.app`
- Separate Supabase project
- Auto-deploy from `develop` branch

**Production:**
- `discourser.ai`
- Production Supabase project
- Manual deploy from `main` branch

### Deployment Strategy

**Model:** Continuous Deployment
- Every merge to `main` auto-deploys to production
- Tests provide sufficient confidence

**Rollback:**
```bash
vercel rollback  # Instant rollback to previous deployment
```

**Blue-Green Deployment:**
- Vercel handles automatically
- New deployment goes live after health checks pass

**Database Migrations:**
```bash
supabase migration new create_table
supabase db push  # Run before deployment
```

### Infrastructure as Code

**V1:** No IaC (Vercel + Supabase dashboards)
**V2:** Consider Terraform if infrastructure complexity grows

**Configuration Management:**
- Environment variables: Vercel dashboard
- Database schema: Supabase migrations (SQL files in repo)

---

## Requirements Traceability

### Functional Requirements Coverage

| FR ID | FR Name | Primary Components | Implementation Notes |
|-------|---------|-------------------|---------------------|
| FR-001 | User Onboarding | Frontend, API Gateway, Data Layer | React form, Supabase Auth |
| FR-002 | Authentication | API Gateway, Data Layer | JWT tokens, password hashing |
| FR-003 | Audio Setup | Frontend | MediaRecorder API, getUserMedia |
| FR-004 | Session Config | Frontend, Session Manager | React form, persist to database |
| FR-005 | Real-time STT | Voice Pipeline, External Integration (AssemblyAI) | WebSocket streaming |
| FR-006 | TTS Responses | Voice Pipeline, External Integration (Google TTS) | Streaming audio |
| FR-007 | Claude Logic | Voice Pipeline, External Integration (Claude) | Context management |
| FR-008 | Context Management | Voice Pipeline, Session Manager | Persist turns to DB |
| FR-009 | Session Duration | Voice Pipeline, Session Manager | Timer, graceful termination |
| FR-010 | Quick Start | Frontend | Routing logic |
| FR-011 | Difficulty Selection | Frontend, Session Manager | Passed to Claude prompt |
| FR-012 | State Persistence | Session Manager, Data Layer | Auto-save every 5s |
| FR-013 | Feedback | Session Manager, External Integration (Claude) | Claude generates feedback |
| FR-014 | Audio Playback | Frontend, Data Layer | HTML5 audio, presigned URLs |
| FR-015 | Session History | API Gateway, Data Layer | SQL query with pagination |

**Coverage:** 15/15 FRs addressed ✓

### Non-Functional Requirements Coverage

| NFR ID | NFR Name | Solutions | Validation |
|--------|----------|-----------|------------|
| NFR-001 | Latency <2s | Streaming, WebSocket, pipeline optimization | Load testing, p95 monitoring |
| NFR-002 | Streaming Feedback | Claude streaming, incremental rendering | Time-to-first-byte measurement |
| NFR-003 | Zero Crashes | State persistence, recovery, try-catch | Chaos testing |
| NFR-004 | 90% Success | Setup wizard, clear errors, Quick Start | Completion rate tracking |
| NFR-005 | GDPR/CCPA | Consent UI, export/delete APIs, RLS | Legal review, test export/delete |
| NFR-006 | Auth Security | Supabase Auth, HTTPS, security headers | Security audit, pen testing |
| NFR-007 | Browser Support | Feature detection, E2E tests | Tests on 4 browsers |
| NFR-008 | Audio Quality | AssemblyAI (WER <10%), quality monitoring | Manual WER measurement |
| NFR-009 | No Instructions | Self-explanatory UI, in-app guidance | User surveys |
| NFR-010 | 20 Concurrent | Serverless auto-scaling, Supabase capacity | Load testing |
| NFR-011 | Code Quality | TypeScript strict, Prettier, 70% coverage | Linting, code review |
| NFR-012 | Budget $3K | Cost tracking, alerts, circuit breaker | Daily monitoring |
| NFR-013 | Graceful Degradation | Timeouts, retry, circuit breaker, clear errors | Chaos testing |

**Coverage:** 13/13 NFRs addressed ✓

---

## Trade-offs & Decision Log

### Trade-off 1: Modular Monolith vs. Microservices

**Decision:** Modular Monolith

**Gained:**
- ✓ Simple deployment, easier debugging, lower complexity
- ✓ Faster development, lower cost
- ✓ Appropriate for solo founder

**Lost:**
- ✗ Independent scaling, team autonomy
- ✗ Technology diversity, fault isolation

**Rationale:** Simplicity and speed outweigh microservices benefits for Level 2 project with solo founder. Clear module boundaries allow future extraction.

---

### Trade-off 2: Three External APIs vs. Integrated Solution

**Decision:** Best-of-breed APIs (AssemblyAI, Claude, Google TTS)

**Gained:**
- ✓ Superior quality, faster time-to-market
- ✓ Managed infrastructure, flexible iteration

**Lost:**
- ✗ 3x failure risk, network latency
- ✗ Cost accumulation, vendor lock-in

**Rationale:** Building custom STT/LLM/TTS prohibitively expensive. External APIs provide production quality immediately. Circuit breakers mitigate failure risk.

---

### Trade-off 3: Real-time Streaming vs. Turn-Based

**Decision:** Real-time streaming

**Gained:**
- ✓ Natural conversation feel
- ✓ Competitive differentiation, core value proposition

**Lost:**
- ✗ Complex implementation, higher technical risk
- ✗ Harder to debug, browser compatibility challenges

**Rationale:** Real-time is make-or-break (NFR-001). Technical spike de-risks latency achievability.

---

### Trade-off 4: Supabase vs. Custom Backend

**Decision:** Supabase

**Gained:**
- ✓ Fast setup, built-in auth, RLS
- ✓ Managed backups, generous free tier

**Lost:**
- ✗ Vendor lock-in, limited control
- ✗ Feature limitations

**Rationale:** Solo founder cannot build auth + DB from scratch. Repository pattern allows future migration if needed.

---

### Trade-off 5: Serverless vs. Long-Running Server

**Decision:** Serverless (Vercel) + custom WebSocket

**Gained:**
- ✓ Auto-scaling, zero ops, pay-per-use
- ✓ Global edge, simple deployment

**Lost:**
- ✗ Cold start latency, timeout limits
- ✗ Vendor lock-in

**Rationale:** Perfect for API routes. WebSocket requires custom server but manageable. Zero ops worth trade-off.

---

### Trade-off 6: V1 Simplicity vs. Future Extensibility

**Decision:** Optimize for V1 simplicity

**Gained:**
- ✓ Faster delivery, lower complexity
- ✓ Learn from V1 before committing to abstractions

**Lost:**
- ✗ Potential refactoring needed for V2
- ✗ Some code duplication

**Rationale:** Ship V1 quickly, validate with users, refactor based on learnings. Module boundaries + tests make refactoring safer.

---

## Open Issues & Risks

### High-Risk Items

**1. Voice Pipeline Latency (<2s target)**
- **Risk**: Technical spike may reveal <2s is unachievable with current architecture
- **Mitigation**: Technical spike (Jan 11-24) validates before full implementation
- **Fallback**: Adjust target to <3s if necessary (product decision with user)

**2. External API Dependencies**
- **Risk**: AssemblyAI, Claude, or Google TTS outage breaks entire system
- **Mitigation**: Circuit breakers, graceful degradation, user-friendly errors
- **Acceptance**: No fallback providers for V1 (cost/complexity not justified)

### Medium-Risk Items

**3. API Budget Overrun**
- **Risk**: Unexpected high usage exceeds $3K budget
- **Mitigation**: Real-time cost tracking, alerts at 50%/75%/90%, circuit breaker at 95%
- **Contingency**: Pause new sessions if approaching limit

**4. Browser Compatibility**
- **Risk**: MediaRecorder/WebSocket support varies across browsers
- **Mitigation**: Feature detection, cross-browser testing, 80% Chrome/Safari acceptable
- **Fallback**: Clear error message, link to supported browsers

### Low-Risk Items

**5. Solo Founder Capacity**
- **Risk**: 15-20 hrs/week may not be sufficient for 14-week timeline
- **Mitigation**: Ruthless scope discipline, Design Lab support, technical spike de-risks
- **Acceptance**: Validation more important than perfection for V1

---

## Assumptions & Constraints

### Assumptions

1. **User Environment**:
   - Users have modern browsers (Chrome, Safari, Firefox, Edge latest 2 versions)
   - Users have microphone and speakers/headphones
   - Users are in reasonably quiet environment for audio quality

2. **Technical**:
   - <2s voice pipeline latency is achievable (validated in technical spike)
   - AssemblyAI, Claude, Google TTS maintain current pricing and SLAs
   - Vercel and Supabase free/hobby tiers sufficient for beta
   - @discourser/design-system components are production-ready for V1 needs
   - Figma → Code workflow reduces UI implementation time
   - PandaCSS + Ark UI combination is stable for production use

3. **Product**:
   - 15-20 beta users sufficient for V1 validation
   - Users willing to accept beta quality (some bugs acceptable)
   - English language only for V1

4. **Business**:
   - $3K API budget sufficient for beta phase
   - Solo founder has 15-20 hrs/week available
   - Design Lab provides UX deliverables on schedule

### Constraints

1. **Budget**: $3,000 total API costs (hard constraint)
2. **Time**: 14 weeks to April 15, 2026 launch (hard constraint)
3. **Team**: Solo founder, 15-20 hrs/week (hard constraint)
4. **Technology**: Committed stack (Next.js 16, Supabase, TypeScript, PandaCSS + Ark UI)
5. **Scale**: Beta limited to 15-20 concurrent users (acceptable constraint)
6. **Language**: English only for V1 (scope constraint)
7. **Platform**: Web-only, no mobile native for V1 (scope constraint)
8. **Design System**: Must use @discourser/design-system for all UI (Design Lab integration)
9. **Node.js**: Version 20.9.0+ required (Next.js 16 minimum)

---

## Future Considerations

### V2 Enhancements (Post-Launch)

**Scalability:**
- Multi-region deployment for international users
- Read replicas for database scaling
- Redis cache for active session state
- WebSocket load balancing for 100+ concurrent users

**Features:**
- Multi-language support (Spanish, Mandarin, Hindi)
- Mobile native apps (iOS, Android)
- Video interviews (add webcam support)
- Team/enterprise features (analytics dashboard, admin controls)
- Custom interview scenarios (user-uploaded job descriptions)

**Performance:**
- Reduce voice pipeline latency to <1s (aggressive optimization)
- Implement caching layers (CDN, Redis)
- Database query optimization (materialized views, denormalization)

**Reliability:**
- Upgrade to 99.9% uptime SLA (multi-region failover)
- Point-in-time database recovery (Supabase Pro tier)
- Automated backup testing (quarterly restore drills)

**Cost Optimization:**
- Evaluate self-hosted STT/TTS if volume justifies (reduce API costs)
- Negotiate volume pricing with AssemblyAI, Claude, Google
- Implement session recording compression (reduce storage costs)

### Technical Debt to Address

1. **Timeout Values**: Initial targets (5s/10s/5s) need tuning based on technical spike
2. **Error Handling**: Expand error taxonomy based on real-world failures
3. **Monitoring**: Add custom dashboards beyond Vercel/Sentry defaults
4. **Testing**: Increase coverage from 70% to 85% for critical paths
5. **Documentation**: API documentation (OpenAPI spec), architecture diagrams

### Migration Paths

**If Supabase Becomes Limiting:**
- Abstract behind repository pattern (already planned)
- Migrate to custom PostgreSQL + custom auth (weeks of work)
- Use Prisma ORM for database abstraction

**If Vercel Becomes Limiting:**
- Next.js is portable (can deploy to any Node.js host)
- Migrate to AWS ECS, Google Cloud Run, or custom Kubernetes
- Requires infrastructure expertise (consider if team grows)

**If Real-time Architecture Inadequate:**
- Fall back to turn-based interaction (remove WebSocket complexity)
- Sacrifice core differentiation (last resort)

---

## Approval & Sign-off

**Review Status:**
- [ ] Technical Lead (Solo founder - self-review)
- [ ] Product Owner (Solo founder)
- [ ] Security Architect (Security audit post-implementation)
- [ ] DevOps Lead (N/A for V1 - Vercel managed)

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-01-04 | willstreeter | Initial architecture |
| 1.1 | 2026-01-05 | willstreeter | Updated frontend stack: Next.js 16, React 19, PandaCSS + Ark UI via @discourser/design-system; Added Design System Integration section; Added Trade-off 7 |

---

## Appendix A: Technology Evaluation Matrix

| Technology | Alternatives Considered | Selection Rationale |
|-----------|------------------------|-------------------|
| Next.js 16 | Remix, SvelteKit, Nuxt | Current LTS, Turbopack stable, Cache Components, DevTools MCP, Vercel optimization |
| React 19 | React 18 | Required by @discourser/design-system peer dependencies, View Transitions, useEffectEvent |
| Tailwind CSS | PandaCSS, Styled Components, Emotion | default Next.js |
| shadcn/ui | Ark UI, Radix UI, Headless UI, React Aria | easy to use |
| Supabase | Firebase, AWS Amplify, Custom | Built-in auth, RLS for privacy, PostgreSQL reliability, generous free tier |
| AssemblyAI | Deepgram, Google Speech-to-Text | Superior accuracy benchmarks, real-time streaming, budget-friendly |
| Claude | GPT-4, Gemini | Superior conversation quality for interviews, fast response times |
| Google TTS | Amazon Polly, Azure TTS | Natural voices, streaming support, reasonable pricing |
| Vercel | Netlify, AWS Amplify, Railway | Optimized for Next.js, excellent DX, auto-scaling, edge network |
| TypeScript | JavaScript | Type safety for maintainability, prevents runtime errors, solo founder needs guardrails |
| PostgreSQL | MongoDB, DynamoDB | Relational data model fits sessions/conversations, ACID guarantees, mature ecosystem |

---

