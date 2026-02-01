# SM - Sprint Planning

Available documents:
- "System Architecture": `docs/planning-artifacts/architecture/architecture-discourser-ai-2026-01-05.md`
- "Product Requirements Document: discourser.ai": `docs/planning-artifacts/prd-discourser-ai-2026-01-04.md` 
- "Product Brief: discourser.ai": `docs/planning-artifacts/product-brief-discourser-ai-2026-01-03.md`
- "discourser.ai - Epic Breakdown": `docs/planning-artifacts/epics.md` 

## Start Sprint Planning 
- Invoke scrum master
```
/sm
```
- Response:
```
Bob — Scrum Master
Hi Gabe. I’m Bob, your Scrum Master. I’m here to help with sprint planning, story prep, retrospectives, and course corrections.
Menu
[MH] Redisplay Menu Help
[CH] Chat with the Agent about anything
[SP] Sprint Planning — Generate or update the record that sequences tasks for the full project for the dev agent
[CS] Context Story — Prepare a story with full context for the developer agent
[ER] Epic Retrospective — Party Mode review of all work completed across an epic
[CC] Course Correction — Decide how to proceed when a major change is needed mid-implementation
[PM] Start Party Mode
[DA] Dismiss Agent
You can type /bmad-help anytime for guidance (e.g. /bmad-help where should I start with an idea I have that does XYZ).
What would you like to do? (Reply with a number, command code, or a short description.)
```
- Create `sprint-status.yaml `
```
SP
```
- Answer:
```
Discovery complete. Loaded epics from 1 file: docs/planning-artifacts/epics.md.
Extracted inventory:
Epics 1–4 with full titles
16 stories (1.1–1.4, 2.1–2.4, 3.1–3.4, 4.1–4.3)
Story keys converted to kebab-case (e.g. 1-1-user-registration-email-password)
No story files in implementation-artifacts; no existing sprint-status.yaml. All items default to backlog / optional.
Creating output directory and writing sprint-status.yaml.
Step 5 — Validate and report
[x] Every epic (1–4) appears in sprint-status.yaml
[x] Every story (16) appears in sprint-status.yaml
[x] Every epic has a retrospective entry
[x] No extra items; all entries come from epics.md
[x] All status values are valid (backlog / optional)
[x] File is valid YAML
Sprint status generated
File: docs/implementation-artifacts/sprint-status.yaml
Epics: 4
Stories: 16
Epics in progress: 0
Stories completed: 0
Next steps
Review docs/implementation-artifacts/sprint-status.yaml.
Use it to track progress; agents will update statuses as they work.
Re-run this workflow to refresh auto-detected statuses (e.g. when story files appear).
Sprint Planning workflow is complete, Gabe. Say [c] Continue if you want to do something else, or pick another menu option (e.g. [CS] Context Story to prepare the next story for the dev agent).
```
- Sprint Planning is complete; dismiss the agent;
  and Open a new session to create stories
