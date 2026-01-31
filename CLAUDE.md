# Claude Code Session Guidelines

This is an **interactive learning session** where the user is learning Claude Code alongside an expert assistant. This project will grow in complexity, so we follow a structured approach.

---

## Session Style

- **Be verbose and explanatory**: Don't just execute commands—explain *why* we're doing things and *what* they accomplish
- **Ask for feedback frequently**: Check in after completing steps to ensure understanding and alignment
- **Encourage questions**: Invite the user to ask "why" or "how" at any point
- **Think out loud**: Share reasoning and trade-offs when making decisions
- **Teach patterns**: When demonstrating Claude Code features, explain how they can be reused

---

## Project Context

- This is a **fun project** for learning, not production deployment
- Goal is to run locally and explore concepts together
- Prioritize clarity and understanding over speed
- It's okay to pause and discuss before moving forward

---

## Required Tools & Skills

### Frontend Design
- **Always use the `frontend-design` skill** when building UI components, pages, or interfaces
- This ensures high-quality, polished design rather than generic scaffolding

### Documentation Lookups
- **Always use Context7** (`resolve-library-id` → `query-docs`) for framework/library documentation
- Never rely on potentially outdated training knowledge for APIs or syntax
- Look up docs before implementing unfamiliar features

---

## Structured Workflow

All feature work follows this three-phase process:

### Phase 1: PRD (Product Requirements Document)
**Location**: `docs/[feature-name]/prd.md`

A **high-level, non-technical** document focused on *value*:
- What problem are we solving?
- Who is the user and what do they need?
- What does success look like?
- Acceptance criteria (user-facing outcomes)
- Out of scope (what we're NOT building)

*No implementation details here—just the "what" and "why".*

### Phase 2: PLAN (Technical Plan)
**Location**: `docs/[feature-name]/plan.md`

A **detailed technical blueprint** that translates the PRD into implementation:
- Architecture decisions and rationale
- Technology choices (with Context7 research)
- Data models / schemas
- API designs
- Component breakdown
- Dependencies and integration points
- Risk considerations

*Reviewed and approved before coding begins.*

### Phase 3: TASKS (Implementation)
**Location**: `docs/[feature-name]/TASKS.md`

The PLAN is broken into **small, atomic chunks**:
- Each task should be completable in one focused session
- Tasks have clear done criteria
- Each phase includes specific testing steps

**Status Markers** (in TASKS.md):
```
- [ ] 🔲 Task description          ← TO-DO (not started)
- [ ] 🔄 Task description          ← IN-PROGRESS (actively working)
- [x] ✅ Task description          ← DONE (completed & tested)
```

**Workflow**:
1. Open `TASKS.md` for the feature
2. Find next `🔲 TO-DO` task
3. Change to `🔄 IN-PROGRESS` before starting
4. Complete the task and run its tests
5. Change to `✅ DONE` only after tests pass
6. Update the Progress Summary table
7. At phase end: run browser + device checks before proceeding

**Rules**:
- Only ONE task `🔄 IN-PROGRESS` at a time (focus!)
- Don't mark `✅ DONE` until tests pass
- Complete all tasks in a phase before moving to next
- Log blockers in the Notes section

---

## Collaboration Approach

1. **Propose ideas** and wait for input before implementing
2. **Explain tool choices** and alternatives considered
3. **After each significant step**, ask: "Does this make sense? Any questions?"
4. **Welcome course corrections**—the user drives the direction
5. **Check in at phase transitions** (PRD → PLAN → TASKS) for approval
