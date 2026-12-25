# ⚓ FEED THE KRAKEN — SESSION CONTEXT & ARCHITECTURAL HANDOFF

> **Last Updated:** 2026-12-25  
> **Branch:** `ui-update` (branched from `master` for Phase 9.3 UI updates `T066`–`T069`)  
> **Production:** Frontend `https://feed-the-kurumeo.vercel.app` | Backend `https://feed-the-kurumeo-backend.onrender.com`  
> **Current Focus:** Phase 8 / `T047` completed ✅ — Resuming **Task T066 (`NavigationPhase.jsx`)** at **Step B1 (Gate B1 🎯)**.

---

## 1. Active Project & Governance Structure

To eliminate context bloat and outdated instructions from earlier model generations, the workspace customization system is organized as follows:
- **Constitution (`.specify/memory/constitution.md` v2.0.0):** Authoritative backend rules, anti-cheat per-player state sanitization, session reconnection, player-controlled pacing, and 100% Nautical English UI invariants.
- **Always-On Rules (`.agents/rules/`):**
  - `root-rule.md`: Source-of-truth hierarchy, task/context sync, language invariants, and anti-pollution scratch mandate (`<appDataDir>/brain/<conversation-id>/scratch/`).
  - `rule-git-workflow.md`: Explicit user approval gate + Conventional Commits before `git commit` / `git push`.
- **Conditional Rules (`trigger: model_decision`):**
  - `rule-frontend-ui.md`: *Eldritch Parchment* palette, unified `'Pirata One'` font, Pirate Hat Captain symbolism (no crowns), zero stock emojis, `1466 × 700` tabletop geometry, Bespoke Uniqueness, and Socket & Peg ergonomics.
  - `rule-code-quality.md`: Domain/Socket/UI separation, invariant validation, idempotency, and build/test checks.
  - `spec-guidelines.md`: 4-tier SDD specification templates (`BR`, `UC`, `ENT`, `AC`).
- **Project UI Skill (`.agents/skills/eldritch-ui-sop/SKILL.md`):** Progressive 7-step Track B workflow with 3 user approval gates (`Gate B1` Matrix ➔ `Gate B2` Mockup ➔ `Gate B3` Sequential Atomic Asset Loop via `image-generator` subagent + Python 100% Alpha extraction & 1:1 Pre-Composite verification).

---

## 2. In-Game Tabletop Geometry & Coordinate Ground Truth (T063 – T065)

All in-game action phases (`CrewAppointment`, `MutinyBoard`, `NavigationPhase`, `MapBoardUI`) mount inside `Game.jsx`'s Captain's Desk container:

| Zone | Asset / Container | Exact Coordinates & Dimensions | Notes |
| :--- | :--- | :--- | :--- |
| **Ambient Cabin** | `backgrounds/cabin_room_bg.jpg` | Full viewport background | Dark chiaroscuro ship cabin + `Vignette` + `DustParticles`. |
| **Captain's Desk** | `backgrounds/tabletop_captain_desk.png` | `1920 × 1069 px` (`aspect-[1920/1069]`) | 90° orthographic flat-lay oak desk (`w-[96vw] max-w-[1500px]`). |
| **Central Stage** | In-desk brass opening (`Game.jsx`) | `left: 11.82%, right: 11.82%, top: 18.15%, bottom: 16.37%` ➔ **`1466 × 700 px` (`2.094 : 1`)** | `overflow-visible` container (`tx0=227, ty0=194` on `1920×1069` desk). Phase trays fit `1:1` (`inset-0 w-full h-full`) with ultra-thin rims (`< 25px`). |
| **Top Phase Dais** | `dais_*` (`1346 × 389 px`) | `top: -6.6%, left: 50% (-translate-x-1/2), width: 52%` | Horizontal beam kisses top tray border while Captain's bicorn hat crest protrudes slightly above. |
| **Tabletop Controls Dock** | External desk plank zone (`Section C`) | `top: 102.5%, height: 14.0%, left: 4%, right: 4%` | Established in T065: primary steppers & action bars sit on the dark oak desk planks *below* the tray's bottom brass rim, freeing 100% of the tray canvas for cards/dockets. |
| **Action Desk Trigger** | `sprites/scroll_action_desk_trigger.png` | Right-side desk margin | Sole toggle between `MapBoardUI` and the active phase overlay (no extra close/peek tabs inside the tray). |
| **Under-Drawer** | `frames/drawer_empty_shell.png` | Non-sticky below desk bottom edge | Houses Tab A (`drawer_radar_base.png` Seating Radar) & Tab B (`card_crew_dossier.png` Crew Roster). |

---

## 3. Existing UI Asset Inventory (`frontend/src/assets/ui/`)

### A. Global Reusable System Tokens (Allowed Across Phases)
- **Environment:** `backgrounds/cabin_room_bg.jpg`, `backgrounds/tabletop_captain_desk.png`, `sprites/scroll_action_desk_trigger.png`.
- **Status & Resource Sprites:** `sprites/gem_emerald_online.png`, `sprites/gem_ruby_offline.png`, `sprites/icon_flintlock_pistol.png`, `sprites/icon_silence_cut_tongue.png`, `sprites/badge_captain_hat.png`, `sprites/stigma_iron_chain.png`, `sprites/stigma_tie_eliminated.png`, `sprites/token_admiralty_key.png`, `sprites/token_brass_helm.png`.

### B. Completed Phase-Specific Bespoke Kits (Reference Anchors Only — Do Not Recycle as Core Frames)
- **T062 (`RoleReveal.jsx`):** `frames/card_tarot_front.png`, `frames/card_tarot_back.png`, `sprites/emblem_{sailor,pirate,cultist,cult_leader}.png`, `sprites/seal_{sailor_admiralty,pirate_mutineer,cult_eldritch}.png`, `sprites/title_role_*.png`, `sprites/kraken_eyes_glow.png`.
- **T064 (`CrewAppointment.jsx`):** `frames/tray_captain_command.png`, `frames/dais_officers_cradle.png`, `frames/tablet_crew_plank.png`, `buttons/btn_peg_{captain,lt,nav}.png`, `buttons/btn_ratify_command.png`.
- **T065 (`MutinyBoard.jsx`):** `frames/tray_mutiny_velvet.png`, `frames/dais_mutiny_command_stakes.png`, `frames/docket_mutiny_sailor.png`, `frames/frame_stepper_counter.png`, `buttons/btn_stepper_{minus,plus}.png`, `buttons/btn_lock_bid.png`, `buttons/btn_eliminate_candidate.png`, `sprites/plaque_{status_deliberating,status_committed,revealed_guns}.png`.

### C. Sandbox Test Routes (`frontend/src/App.jsx`)
- `/test/role-reveal` (`TestRoleReveal.jsx`)
- `/test/crew-appointment` & `/test-crew-appointment` (`TestCrewAppointment.jsx`)
- `/test-mutiny`, `/test/mutiny`, `/test/mutiny-board` (`TestMutinyBoard.jsx`)

---

## 4. Next Immediate Work: Resume Task T066 (`NavigationPhase.jsx`)

When the user says to resume **Task T066**:
1. **Current State:** Step B1 (Z-Index Layering + 10-Asset Bespoke Matrix covering `tray_navigation_chart.png`, `dais_navigation_bridge.png`, `card_nav_{back,sailor,pirate,cult}.png`, `docket_emergency_sailor.png`, `peg_course_compass.png`, `btn_seal_logbook.png`, `btn_jump_overboard.png`) has already been presented in chat and is waiting at **Gate B1 🎯** for user approval or adjustment.
2. **Game Logic Must Preserve All 5 Sub-Phases:**
   - `NAVIGATION` / `NAVIGATION_CAPTAIN_DRAW` (`onStartNavigation`, `onCaptainSelectCard`)
   - `NAVIGATION_LIEUTENANT_DRAW` (`onLieutenantSelectCard`)
   - `NAVIGATION_NAVIGATOR_DECISION` (`onNavigatorSelectCard`, `onNavigatorJumpOverboard` + confirm modal)
   - `EMERGENCY_NAVIGATOR_SELECTION` (`onAppointEmergencyNavigator` across eligible crew)
   - `EXECUTE_ACTIONS` (`room.executedNavigationCard` reveal + 7 card action types: `DRUNK`, `CULT_UPRISING`, `ARMED`, `DISARMED`, `MERMAID`, `TELESCOPE`, `NONE`)
3. **Also Remember in Step B5:** Update `Game.jsx` lines 541–556 to mount `<NavigationPhase ... />` directly inside the `1:1` Central Stage container (removing the legacy `overflow-y-auto p-2 sm:p-4 bg-[#0C0907]/90` wrapper, matching `CrewAppointment` and `MutinyBoard`).
