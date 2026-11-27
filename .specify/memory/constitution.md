<!--
Sync Impact Report:
- Version change: 1.3.0 → 2.0.0
- Summary: Refactored for frontier agent workflow; resolved pacing/timer and language/comment contradictions; codified strict anti-cheat state sanitization and the 1:1 Orthographic "Eldritch Parchment" Tabletop UI architecture.
-->
# Feed the Kraken Web App Constitution

## Core Principles

### I. Uncompromising Game Logic & Authoritative Backend (Source of Truth)
- Core game mechanics, hidden role rules, mutinies, navigation card draws, map events, and victory checks MUST strictly follow [game-mechanics-v1.md](file:///d:/PersonaPropjects/Feed%20The%20Kurumeo/feed-the-kraken/document/game-mechanics-v1.md) and the feature specifications in `spec/features/`.
- The Backend (`backend/src/models/` & `backend/src/services/`) is the single authoritative source of truth and MUST remain strictly decoupled from Socket transport (`backend/src/socket/index.js`) and Frontend UI (`frontend/src/`).
- **Strict Information Hiding (Anti-Cheat):** Secret state (hidden roles, Cult conversions, private Navigation/Logbook cards, Cabin Search, Mermaid/Telescope peeks) MUST NEVER leak in broadcast `room_state` payloads. Always sanitize room snapshots per recipient and deliver secret payloads exclusively to authorized sockets.
- Never invent undocumented rules or edge-case behaviors—always clarify ambiguities with the user first.

### II. Modular Engineering & Defensive State Invariants
- Domain mutations MUST validate actor authority (e.g., Host, Incumbent Captain, Lieutenant, Navigator), valid `gamePhase`, and target eligibility (`status !== 'ELIMINATED'`, `status !== 'OFF_DUTY'`, `speechRestricted`) before modifying state.
- Guard against duplicate/concurrent submissions (idempotency on votes, card draws, and confirmations) and never silence domain or WebSocket errors with empty `try/catch` blocks.

### III. Real-Time Synchronization, Resilience & Pacing
- **Session Identity & Recovery:** Every player is identified by a persistent client `sessionToken` stored in `localStorage`, preventing duplicate multi-tab hijacking while enabling seamless reconnection (F5 / network drop) via in-memory state + Redis snapshots (`RoomManager.saveSnapshot`).
- **Disconnect vs. Leave:** Distinguish temporary `socket_disconnect` (mark player `OFFLINE`, preserve seat and game state) from intentional `player_leave` or Host `dissolve_room`.
- **Player-Controlled Pacing:** Phase transitions that involve crew deliberation or public outcome reveals (e.g., Mutiny outcome ratification, Map/Event resolution) MUST require explicit confirmation by the authorized player (typically Captain) rather than jarring instant auto-skips, while phase countdown timers (`phaseDeadline`, timed Night/Role Reveal windows) operate as specified per Use Case.
- **Host Authority:** The Room Host retains authority to dissolve the room (`dissolve_room`) at any stage, cleanly resetting clients back to Home.

### IV. Cohesive "Eldritch Parchment" UX & 100% Nautical English UI
- Frontend presentation MUST adhere to the *"Eldritch Parchment"* design system ([art-direction-guide.md](file:///d:/PersonaPropjects/Feed%20The%20Kurumeo/feed-the-kraken/spec/features/007-frontend-ui-revamp/art-direction-guide.md) & `.agents/rules/rule-frontend-ui.md`): unified `'Pirata One'` typography, warm candlelight chiaroscuro, orthographic 90° Captain's Tabletop (`1466 × 700 px` Central Stage), bespoke hand-inked assets, Pirate Bicorn/Tricorn Captain symbolism (no royal crowns), and zero stock Unicode emojis.
- **100% English Display Language:** Every user-facing string in the Frontend UI MUST be written in atmospheric Nautical English (`en-US`), with zero Vietnamese text mixed into components.

### V. Focused Verification & Testing Standards
- **Backend Mechanics:** Core game logic and domain invariants MUST be backed by deterministic unit tests (`backend/test/`) and testable end-to-end via the CLI Headless Bots sandbox (`scripts/bots/`).
- **Frontend UI:** Revamped phases and screens MUST provide interactive Sandbox test routes (`/test/...` in `frontend/src/App.jsx`) covering multi-player counts (`5`–`11` players) and pass `npm run build` with zero errors.

### VI. Documentation & Code Language Standards
- **Source Code & Git:** Identifiers (variables, functions, classes, file names), Socket event names, and Conventional Commit messages MUST be in English.
- **Specifications & Project Docs:** Specs (`spec/`), plans, and handoff documents (`task.md`, `session_context.md`) are written in clear technical Vietnamese with English headings and domain terms.

## Governance

This Constitution is the highest technical and architectural authority of the repository, operating alongside active workspace rules in `.agents/rules/` and skills in `.agents/skills/`.
- Whenever a user instruction appears to conflict with this Constitution or established game mechanics, the agent MUST flag the conflict clearly and confirm with the user before proceeding.
- Material architectural changes require updating this Constitution and incrementing its semantic version.

**Version**: 2.0.0 | **Ratified**: 2026-08-11 | **Last Amended**: 2026-11-27
