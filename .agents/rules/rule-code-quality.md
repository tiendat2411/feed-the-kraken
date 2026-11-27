---
trigger: model_decision
description: Apply when implementing, refactoring, or debugging backend services, domain models, Socket.IO handlers, game mechanics, or stateful frontend game logic.
---

# CODE QUALITY, SPEC ALIGNMENT & DEFENSIVE ENGINEERING

## 1. Pre-Implementation Alignment
- **Spec-Driven Execution:** Before implementing backend or game-mechanic changes, read the corresponding Feature Spec, Use Case (`UC-XXX`), and Entity (`ENT-XXX`) in `spec/features/` (and [game-mechanics-v1.md](file:///d:/PersonaPropjects/Feed%20The%20Kurumeo/feed-the-kraken/document/game-mechanics-v1.md)).
- **No Unspecified Mechanics:** Never silently add unapproved game rules, hidden side effects, or undocumented state transitions. Ask the user or propose a spec update first.

## 2. Implementation Invariants
- **Strict Separation of Concerns:** Keep core domain rules (`backend/src/models/` & `backend/src/services/`) decoupled from Socket.IO transport (`backend/src/socket/index.js`) and React presentation (`frontend/src/`).
- **Information Hiding (Anti-Cheat):** Secret state (roles, Cult conversions, drawn Navigation/Logbook cards, Cabin Search, Mermaid/Telescope peeks) MUST NEVER leak in public `room_state` broadcasts. Always sanitize per player and emit private payloads only to authorized recipients.
- **Defensive Invariant Checks:** Validate actor authority (e.g., `room.captainId === player.id`), valid `gamePhase`, and player eligibility (`status !== 'ELIMINATED'`, `status !== 'OFF_DUTY'` where applicable) before mutating state. Throw explicit errors and surface clear feedback—never swallow errors in empty `try/catch` blocks.
- **Idempotency & Reconnection Safety:** Guard against duplicate submissions (double-clicks / rapid re-emits), preserve seat state on temporary `socket_disconnect`, and persist Redis snapshots via `RoomManager.saveSnapshot` after state mutations.

## 3. Verification Checklist Before Proposing Commit
1. Confirm Acceptance Criteria (`Given-When-Then`) and edge cases (disconnect, F5 reload, tie/empty-deck/0-gun fallbacks) are satisfied.
2. Ensure Frontend components preserve 100% of existing props, Socket listeners, and sound triggers when revamping UI.
3. Run relevant unit tests (`backend/test/`) for backend changes and `npm.cmd --prefix frontend run build` for frontend changes to guarantee 0 build/runtime errors.
