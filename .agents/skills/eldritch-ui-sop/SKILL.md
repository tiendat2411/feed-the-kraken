---
name: eldritch-ui-sop
description: >-
  Mandatory 7-step Track B workflow with 3 user approval gates and sequential atomic asset crafting
  for Feed the Kraken Frontend UI & Gameplay Phase revamps (Tasks T066-T069). Use whenever designing,
  generating assets for, or implementing UI screens/components in the Eldritch Parchment style.
---

# Eldritch Parchment UI Revamp & Atomic Asset Pipeline (Track B SOP)

Use this skill alongside `.agents/rules/rule-frontend-ui.md` whenever revamping a gameplay phase or UI screen (such as `T066 NavigationPhase.jsx`, `T067 MapBoardUI.jsx`, `T068 EndGame.jsx`).

## Core Execution Rules (Non-Negotiable)

1. **Strict 3-Gate Sequential Workflow (Never Skip or Batch Gates):**
   - **Gate B1 (After Step B1 🎯):** Present Z-Index Layering + Bespoke Asset Matrix ➔ **STOP & WAIT FOR USER APPROVAL**.
   - **Gate B2 (After Step B2 🎯):** Generate & present overall Visual Mockup ➔ **STOP & WAIT FOR USER APPROVAL**.
   - **Gate B3 (During Step B3 🎯):** Execute the **Sequential Atomic Asset Micro-Loop** **ONE asset at a time** (Concept + Generation + 100% Alpha Extraction + 1:1 Python Pre-Composite). Present both the **Standalone PNG** and **1:1 Pre-Composite Preview** ➔ **STOP & WAIT FOR USER APPROVAL** before starting the next asset.
   - **Never write JSX component code (Step B5)** until all assets in the matrix are approved.
2. **Strict Ban on Batch Generation & Lazy Cropping:**
   - Never crop interactive sprites/cards/buttons out of the Step B2 mockup.
   - Generate each atomic asset independently via the `image-generator` subagent (`invoke_subagent` with `TypeName: "image-generator"`) on a clean solid neutral background, then run a Python alpha-extraction script in `<appDataDir>/brain/<conversation-id>/scratch/`.
3. **Workspace Hygiene & Fast Python Geometry:**
   - Save all scratch scripts, intermediate masks, and pre-composite PNGs exclusively inside `<appDataDir>/brain/<conversation-id>/scratch/` (copying preview artifacts to `<appDataDir>/brain/<conversation-id>/` when embedding for review). Never pollute `frontend/` or project root.
   - Use Python (`PIL.Image`) for exact bounding-box inspection, circle/socket center calculation, and 1:1 pre-compositing instead of slow repetitive browser subagent loops.

---

## Golden Benchmark Reference Anchors (T064 & T065)

Always anchor art style, proportions, line weight, and ergonomics to the approved **T064 (`CrewAppointment`)** and **T065 (`MutinyBoard`)** assets in `frontend/src/assets/ui/` (never use `tabletop_captain_desk.png` as a sprite style reference—it is only the `1920 × 1069` host desk):

- **Trays (`1466 × 700 px`, `2.094 : 1`, rim `< 25px`):** `frames/tray_captain_command.png`, `frames/tray_mutiny_velvet.png`
- **Top Daises (`1346 × 389 px`, `top: -6.6%`, `width: 52%`):** `frames/dais_officers_cradle.png`, `frames/dais_mutiny_command_stakes.png`
- **Dockets / Plank Tablets (`811 × 1105 px`):** `frames/tablet_crew_plank.png`, `frames/docket_mutiny_sailor.png`
- **Concentric Pegs & Status Plaques:** `buttons/btn_peg_captain.png`, `buttons/btn_peg_lt.png`, `buttons/btn_peg_nav.png`, `sprites/plaque_status_committed.png`, `sprites/plaque_revealed_guns.png`
- **Low-Profile Action Bars (`top: 102.5%` on Captain's Desk below tray):** `buttons/btn_ratify_command.png` (`760 × 170`), `buttons/btn_lock_bid.png` (`1270 × 242`), `frames/frame_stepper_counter.png`

### Golden Prompting Formula for `image-generator`
- **Positive:** `"Orthographic 90-degree perpendicular flat lay top-down view, isolated standalone 2D game UI asset on a solid uniform neutral background, hand-drawn black ink outlines with slight organic tremor and crosshatching, gouache and watercolor texture, dark fantasy eldritch nautical aesthetic (Don't Starve Together x Darkest Dungeon), weathered aged oak wood, oxidized verdigris brass bevels with dome rivets, hand-stitched leather / aged vellum, warm candlelight chiaroscuro."`
- **Negative:** `"NO isometric or tilted 3D perspective, NO photorealistic CGI/Blender glossy reflections, NO neon glow, NO modern sleek UI gradients, NO royal medieval crowns (use Pirate Bicorn/Tricorn hat for Captain), NO baked dynamic UI text unless specified, NO thick bulky outer borders."`
- **Layout Isolation:** When referencing existing assets for art style, explicitly instruct: `"Reference ONLY for ink line work, weathering, and material palette; DO NOT copy the reference layout or silhouette."`

---

## Step-by-Step Procedure

### Step B1: Layering Architecture & Bespoke Asset Matrix (🎯 GATE 1)
1. Audit the target component's existing React props, state, sub-phases, Socket callbacks, and edge cases so 100% of game logic is preserved.
2. Define the **Z-Index Layer Map** inside the `1466 × 700 px` Central Stage + `top: 102.5%` Tabletop Controls Dock.
3. Propose the **Bespoke Asset Matrix** ordered strictly from bottom to top:
   - `Layer 1`: Base Phase Tray (`1466 × 700 px`, `< 25px` rim)
   - `Layer 2`: Top Dais / Holders
   - `Layer 3`: Bespoke Cards / Dockets (with transparent portholes or recessed sockets)
   - `Layer 4`: Standalone Sprites / Plaques / Ergonomic Peg Coins (`1:1` concentric fit)
   - `Layer 5`: Low-Profile Tabletop Action Bars
4. **STOP at Gate B1** and wait for user approval.

### Step B2: Full-Context Visual Mockup (🎯 GATE 2)
1. Invoke `image-generator` to create a 90° top-down visual concept mockup showing how the bespoke tray, dais, cards, pegs, and desk controls harmonize together.
2. Present the mockup and layout breakdown to the user.
3. **STOP at Gate B2** and wait for user approval.

### Step B3: Sequential Atomic Asset Loop (🎯 GATE 3 — ONE ASSET PER TURN)
For each asset `1..N` in the approved matrix, run this micro-loop **individually**:
1. **Generate Standalone:** Invoke `image-generator` for *only* the current asset on a clean solid background, referencing T064/T065 anchors for material consistency.
2. **Extract 100% Clean Alpha (Python in `scratch/`):**
   - Strip background cleanly with zero white/gray halo fringe around black ink contours.
   - Punch 100% transparent alpha (`A=0`) inside open cavities (porthole windows, key loops, helm spokes, chain gaps).
   - Verify exact dimensions and `getbbox()` tight crop/aspect ratio; save final PNG to `frontend/src/assets/ui/{frames|sprites|buttons}/`.
3. **1:1 Pre-Composite Verification (Python in `scratch/`):**
   - Composite the new asset at its exact target coordinates onto `tabletop_captain_desk.png` (`tx0=227, ty0=194, tw=1466, th=700`) + previously approved phase layers.
   - Verify 90° flat-lay alignment, rim clearance, and concentric Socket & Peg fit.
4. **Present & Pause:** Show both **(a) Standalone Alpha PNG** and **(b) 1:1 Pre-Composite PNG** to the user, then **STOP and wait for approval** before moving to asset `i+1`.

### Step B4: Asset Inventory Audit
Verify all approved assets are cleanly organized under `frontend/src/assets/ui/{backgrounds,frames,sprites,buttons}/` with zero leftover files inside the workspace.

### Step B5: Complete JSX Implementation & Layer Assembly
- Assemble layers using percentage coordinates + `aspect-[W/H]` inside the `1466 × 700` stage so scaling remains 1:1 distortion-free across viewports.
- Preserve 100% of game logic, state transitions, timers, `SoundEngine` cues, and accessibility/hover micro-interactions (`hover:scale-[1.02]`, `active:scale-95`, soft radial aura `boxShadow`).
- Output 100% complete code (zero truncation or `/* ... */` placeholders).

### Step B6: Sandbox Route & Build Verification
- Create/update a dedicated Sandbox page (`frontend/src/pages/Test<Phase>.jsx`) and register convenient route aliases in `frontend/src/App.jsx` so every sub-phase, role perspective, and player count (`4`–`10` candidates) can be tested interactively.
- Run `npm.cmd --prefix frontend run build` and verify **0 build errors**.

### Step B7: Handoff & Commit Gate
- Update `task.md` and `session_context.md`, summarize verification results, and follow `.agents/rules/rule-git-workflow.md` to propose a Conventional Commit and ask permission before committing/pushing.
