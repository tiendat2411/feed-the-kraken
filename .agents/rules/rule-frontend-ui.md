---
trigger: model_decision
description: Apply whenever designing, editing, reviewing, or discussing Frontend UI components, CSS/Tailwind styling, layouts, or graphic assets (Eldritch Parchment art direction & Golden Benchmark standards).
---

# FRONTEND UI & "ELDRITCH PARCHMENT" DESIGN STANDARDS

Reference spec: [art-direction-guide.md](file:///d:/PersonaPropjects/Feed%20The%20Kurumeo/feed-the-kraken/spec/features/007-frontend-ui-revamp/art-direction-guide.md) & [ingame-command-layout-spec.md](file:///d:/PersonaPropjects/Feed%20The%20Kurumeo/feed-the-kraken/spec/features/007-frontend-ui-revamp/ingame-command-layout-spec.md).  
For new UI screens/phases (`T066`–`T068`), you **MUST** also read and execute `.agents/skills/eldritch-ui-sop/SKILL.md`.

## 1. Visual DNA & Palette ("Candlelight in the Abyss")
- **Style:** *Don't Starve Together × Lovecraftian Sea Horror × Darkest Dungeon* — hand-inked black contours with slight organic tremor, crosshatching, gouache/watercolor weathered oak, oxidized verdigris brass rivets, stitched leather, and stained parchment.
- **Tokens (`tailwind.config.js` / `index.css`):**
  - Foundation: `abyss` (`#0A0A08`), `hull-dark` (`#1A1510`), `hull` (`#2A2118`), `hull-light` (`#3D3228`), `parchment-dim` (`#9B8E72`), `parchment` (`#D4C5A0`), `parchment-bright` (`#F0E6CC`).
  - Accents: `verdigris` (`#4A7A6A`), `moss` (`#3A5A3A`), `gold` (`#C9A84C`), `firelight` (`#E8A63E`), `ember` (`#D4622A`), `blood` (`#8B1A1A`), `brine` (`#2A4A4A`).
  - Factions (aged pigments, never neon): `sailor` (`#4A7A8C`), `pirate` (`#A83B2A`), `cult` (`#6B3FA0`).

## 2. Typography, Language & Symbolism Invariants
- **Unified Font:** 100% `'Pirata One', Georgia, serif` across `font-display`, `font-heading`, and `font-body`.
- **100% Nautical English (`en-US`):** Every UI label, phase header, button, modal, placeholder, and status message must be in atmospheric nautical English.
- **Zero Stock Emojis / Icons:** Strictly NO Unicode emojis (`👑`, `🔫`, `🧭`, `⚓`, `💀`, `🐙`, etc.) or flat stock icon packs (Lucide/FontAwesome). Use bespoke transparent PNG sprites (`frontend/src/assets/ui/`) or custom hand-inked woodcut SVGs.
- **Captain Symbolism (Pirate Hat Mandate):** Represent the Captain exclusively with a **Captain's Bicorn or Tricorn Pirate Hat** (`badge_captain_hat.png` / carved brass bicorn). **Strictly NO royal/medieval crowns.**

## 3. Strict Visual Bans (Anti-Slop)
- NO `#FFFFFF` pure white (brightest allowed is `parchment-bright` `#F0E6CC`).
- NO Apple/Linear `backdrop-blur` glassmorphism, neon purple/blue gradients, or flat untextured surfaces.
- NO large modern pill radii (`rounded-2xl`, `rounded-3xl`, `rounded-full` on containers; use sharp/weathered `2px`–`6px` corners, reserving `rounded-full` strictly for circular portholes/coins/auras).
- NO baking dynamic text/buttons into background canvases, and NO lazy cropping of sprites out of full composite mockups.

## 4. In-Game Tabletop Geometry & Golden Benchmark (T064 + T065 Ground Truth)
- **Orthographic 90° Top-Down Flat Lay:** All tabletop trays, daises, dockets, cards, and pegs must be strictly perpendicular 90° top-down (no tilted 3D isometric angles). Note: `tabletop_captain_desk.png` (T063) is the host stage container only; use **T064 (`CrewAppointment`) & T065 (`MutinyBoard`)** assets as the ground-truth benchmark for line work, material detail, and ergonomics.
- **Central Stage Container (`Game.jsx`):** Bounded by the desk's engraved brass opening (`left: 11.82%, right: 11.82%, top: 18.15%, bottom: 16.37%` inside the `1920 × 1069` desk = exact **`1466 × 700 px` / `2.094 : 1`** `overflow-visible` stage).
- **Ultra-Thin Tray Rim (`< 25px`):** Phase trays fit `1:1` (`1466 × 700 px`) with slim rims to maximize interior card space.
- **Top Dais & External Desk Controls Dock:**
  - Phase Dais anchors at top center (`top: -6.6%`, `width: 52%`, bicorn crest protruding slightly over the top brass rim).
  - Primary Action Controls (steppers, lock/confirm bars, secondary actions) sit cleanly *outside* the tray on the Captain's Desk oak planks below (`top: 102.5%`, `height: 14%`), freeing 100% of the tray interior for cards/dockets.
  - Soft radial luminous porthole halos (`boxShadow: '0 0 14px 3px rgba(...)'`) indicate active/winner/self states instead of harsh rectangular borders.

## 5. Bespoke Phase Uniqueness & Socket-Peg Principle
- **Reusable Global Tokens Only:** Only `cabin_room_bg.jpg`, `tabletop_captain_desk.png`, `scroll_action_desk_trigger.png`, `gem_emerald_online.png`, `gem_ruby_offline.png`, `icon_flintlock_pistol.png`, `icon_silence_cut_tongue.png`, and `stigma_iron_chain.png` / `stigma_tie_eliminated.png` may be reused across gameplay phases.
- **Bespoke Phase Core:** Every gameplay phase (`T064`–`T068`) requires its own dedicated tray/canvas, phase-specific cards/dockets, status plaques/seals, and low-profile action bars.
- **Socket & Peg Principle:** Separate large decorative regalia displayed on the Dais from compact concentric **Peg Coins / Seals** (`1:1` aspect) that snap dead-center into recessed circular sockets on cards/dockets.
