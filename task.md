# Tasks: Feed The Kraken — Master Implementation Tracker

**Specs & References**: `spec/features/001`–`007`, `document/game-mechanics-v1.md`, `.specify/memory/constitution.md`  
**UI Rules & SOP**: `.agents/rules/rule-frontend-ui.md`, `.agents/skills/eldritch-ui-sop/SKILL.md`

---

## Completed Foundation & Core Gameplay Phases (Phases 1 – 7 & 9.1 – 9.2) ✅

### Phase 1 & 2: Infrastructure, Persistence & Realtime Gateway
- [x] T001 Initialize Node.js backend (`backend/`: Express, Socket.IO, Redis, SQLite/PG).
- [x] T002 Initialize React + Vite + Tailwind CSS frontend (`frontend/`).
- [x] T003 [P] Configure ESLint & Prettier formatting.
- [x] T004 Setup Redis snapshot client (`backend/src/config/redis.js`).
- [x] T005 Setup persistent Database config (`backend/src/config/db.js`).
- [x] T006 Implement `SocketGateway` (`backend/src/socket/index.js`) with `sessionToken` auth & disconnect handling.
- [x] T007 Implement `RoomManager` (`backend/src/services/RoomManager.js`) for room lifecycle, reconnect & sanitized broadcasts.
- [x] T008 Setup React Router (`frontend/src/App.jsx`) & `SocketContext` (`frontend/src/contexts/SocketContext.jsx`).

### Phase 3 & 3.5: BR-001 (Lobby & Secret Roles) & BR-006 (Headless Bots Sandbox)
- [x] T009–T014 [BR-001] `Room` & `Player` models, Lobby management/kick/leave, `RoleDistributionService`, private role emission, and `RoleReveal.jsx`.
- [x] T039–T046 [BR-006] Headless Bot Sandbox (`scripts/bots/`: `BotClient`, `BotManager`, `AutoResponder`, `CLIController`, `npm run bot:spawn`).

### Phase 4 – 7: Core Game Mechanics (BR-002 to BR-005) & Fault Tolerance
- [x] T015–T019 [BR-002] `MutinySession` & `MutinyService` (Team appointment, secret gun bidding, tie-breaker chain elimination, cut-tongue restriction, Captain confirmation).
- [x] T020–T024 [BR-003] `NavigationDeck` & `NavigationService` (Captain 2-card draw, Lieutenant 2-card draw, shuffled 2-card Logbook, Navigator steer / Jump Overboard, Emergency Navigator).
- [x] T025–T030 [BR-004] `MapBoard` & `ExecutionService` (Quick/Long journey map graphs, Cabin Search, Flogging, Cut Tongue, Feed the Kraken, Card Effects: Drunk/Armed/Disarmed/Mermaid/Telescope, and Cult Uprising ritual).
- [x] T031–T035 [BR-005] `GameResult`, `OffDutyService` shift rotation, `VictoryService` win checks, and `EndGame` state freeze.
- [x] T036–T038 [Phase 8] Redis snapshot fault-tolerance, disconnect/reconnect recovery verification, and `SoundEngine` audio cues.

### Phase 9.1 & 9.2: "Eldritch Parchment" Design System, Home, Lobby & Base HUD
- [x] T048–T057 [BR-007] Tailwind & CSS Design Tokens (`tailwind.config.js`, `index.css` — unified `'Pirata One'` typography & *Eldritch Parchment* palette) + shared primitives (`PanelWood`, `CardParchment`, `ButtonWood`, `InputPlank`, `Vignette`, `DustParticles`, `CandleProp`).
- [x] T058–T061 [BR-007] Revamped `Home.jsx`, `Lobby.jsx` (`LobbyHeader`, `CrewPlate`, `MapSelector`, `AvatarSelector`, `StartVoyageButton`), and `GameHeader.jsx` / `EventModalOverlay.jsx` (100% Nautical English `en-US`, bespoke hand-inked assets).

---

## Active Track — Phase 9.3: In-Game Tabletop & Gameplay Phases Revamp (BR-007) 🎨

**Architecture Standard**: Orthographic 90° Captain's Desk (`tabletop_captain_desk.png`, `1920 × 1069`) hosting the `1:1` **Central Stage (`1466 × 700 px` / `2.094 : 1`)** + External Tabletop Controls Dock (`top: 102.5%`). Mandatory 3-Gate Track B workflow (`eldritch-ui-sop`).

- [x] T062 [BR-007] Revamp `RoleReveal.jsx`: Antique Tarot 3D card flip (`card_tarot_front.png`, `card_tarot_back.png`), custom faction emblems/seals/titles, and Kraken eldritch night overlay (`/test/role-reveal`).
- [x] T063 [BR-007] Revamp Captain's Tabletop Environment & Under-Drawer (`Game.jsx`, `CrewSeatingDrawer.jsx`): Cabin backdrop (`cabin_room_bg.jpg`), 90° flat-lay desk (`tabletop_captain_desk.png`), Central Stage alternating Sea Chart & Action Desk via `scroll_action_desk_trigger.png`, and non-sticky Under-Drawer (`drawer_empty_shell.png`) with Circular Seating Radar & Crew Dossiers (Commit `245ac30`).
- [x] T064 [BR-007] Revamp Crew Appointment Phase (`CrewAppointment.jsx`): Bespoke Golden Benchmark 10-asset kit (`tray_captain_command.png`, `dais_officers_cradle.png`, `tablet_crew_plank.png`, `btn_peg_captain/lt/nav.png`, `btn_ratify_command.png`, `token_admiralty_key/brass_helm.png`, `stigma_iron_chain.png`) + adaptive 5–11 player layout (`/test/crew-appointment`, Commit `c1ca24f`).
- [x] T065 [BR-007] Revamp `MutinyBoard.jsx`: Bespoke 12-asset red velvet mutiny kit (`tray_mutiny_velvet.png`, `dais_mutiny_command_stakes.png`, `docket_mutiny_sailor.png`, gun stepper & wager controls on Captain's Desk below tray, adaptive normal vs. crowded 10-candidate flank/2x3 grid, reveal & tie-breaker elimination) (`/test-mutiny`, Commit `ee3c28c`).
- [ ] T066 [BR-007] Revamp `NavigationPhase.jsx`: Bespoke `1466 × 700` Navigation Chart Tray, Bridge Dais (Captain ➔ Lieutenant ➔ Navigator flow + Deck/Discard/Logbook counters & timer), bespoke Sailor/Pirate/Cult Course Cards & Secret Card Back (2-card draw & Logbook selection), Jump Overboard danger action & confirmation modal, Emergency Navigator selection dockets, and Executed Card reveal (`/test-navigation`). *(Active — Gate B1 awaiting asset matrix approval).*
- [ ] T067 [BR-007] Revamp `MapBoardUI.jsx`: Bespoke weathered vellum Sea Chart inside the `1466 × 700` Central Stage, Quick & Long Journey route graphs, distinct Sailor/Pirate/Cult destination zones, animated ship token (`ship-bob`), Cult Uprising track, and interactive event nodes/popovers.
- [ ] T068 [BR-007] Revamp `EndGame.jsx`: Faction-specific Victory/Defeat presentation (Sailor Admiralty / Pirate Mutineers / Kraken Cult), dramatic full-table role reveal of all players (using Pirate Hat Captain symbolism — no royal crowns), voyage summary, and Play Again / Leave controls.
- [ ] T069 [BR-007] Final UI Verification & Polish: Cross-screen audit for Design System consistency, 100% English & zero stock emojis, responsive scaling (`375px`–`1920px+`), 60 FPS animations, `prefers-reduced-motion` support, and clean `npm run build`.

---

## Remaining Deployment & Live Testing Tracks

### Phase 8: Deployment
- [x] T047 Production build & deployment configuration for Frontend (Vercel: https://feed-the-kurumeo.vercel.app) and Backend (Render: https://feed-the-kurumeo-backend.onrender.com), auto-deployed from master.

### Phase 10: Live Gameplay Operations & Dynamic Bugfix Backlog 🧪
*Bugs or state desyncs discovered during live multiplayer / bot testing are logged here dynamically as `T07x [BUG/FIX]` and resolved with regression checks.*

- [x] T070 [FIX/BUG] Supply Line gun refill: Refill guns up to 3 for all non-eliminated players (including OFF_DUTY).
- [x] T071 [FIX/BUG] Cult Conversion for OFF_DUTY: Allow converting OFF_DUTY players into cultists across ExecutionService, MapBoardUI, and AutoResponder (excluding only ELIMINATED).
- [x] T072 [AUDIT/FIX] Player status lifecycle audit (ACTIVE / OFF_DUTY / ELIMINATED): OFF_DUTY only restricts regular navigation appointment; Mutiny required guns and MutinyBoard ballot list exclude ELIMINATED players.
- [x] T074 [FIX/BUG] Cult Uprising hidden-role protection when Cult Leader is ELIMINATED: Added 20s fake deliberation delay (`resolveCultNightFake`) and ghost screen in MapBoardUI.
