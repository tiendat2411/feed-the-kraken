---
trigger: always_on
---

# CORE PROJECT RULES — FEED THE KRAKEN

1. **Architecture & Game-Logic Source of Truth:**
   - Before modifying architecture, game rules, backend state, or Socket contracts, read [.specify/memory/constitution.md](file:///d:/PersonaPropjects/Feed%20The%20Kurumeo/feed-the-kraken/.specify/memory/constitution.md) (and [game-mechanics-v1.md](file:///d:/PersonaPropjects/Feed%20The%20Kurumeo/feed-the-kraken/document/game-mechanics-v1.md) when touching game mechanics).
   - Never invent unverified game rules or hidden flows. If a user request conflicts with the Constitution or official mechanics, warn the user immediately and clarify before coding.

2. **Task & Session Context Management:**
   - At the start of a new coding/UI task, check [task.md](file:///d:/PersonaPropjects/Feed%20The%20Kurumeo/feed-the-kraken/task.md) and [session_context.md](file:///d:/PersonaPropjects/Feed%20The%20Kurumeo/feed-the-kraken/session_context.md) for current progress and active architectural anchors.
   - Upon completing a task, mark `[x]` in `task.md` and update `session_context.md`. Always consult the user before altering planned scope in `task.md`.

3. **Frontend UI & Asset Work Routing:**
   - Whenever discussing, designing, or coding Frontend UI, layouts, styling, or graphic assets, read `.agents/rules/rule-frontend-ui.md`.
   - For UI component/page revamps (especially Phase 9 Tasks `T066`–`T068`), activate and strictly follow the project skill **`eldritch-ui-sop`** (`.agents/skills/eldritch-ui-sop/SKILL.md`), including its mandatory user approval gates. Do NOT apply generic SaaS/minimalist/glassmorphism aesthetics.

4. **Language & Display Standards:**
   - **Frontend UI Display Text:** Strictly **100% Nautical English (`en-US`)** (e.g., `CREW QUARTERS`, `MUTINY VOTE`, `CAPTAIN'S LOG`, `START VOYAGE`). Zero Vietnamese strings and **zero stock Unicode emojis** (`👑`, `🔫`, `🧭`, `⚓`, etc.) in Frontend UI.
   - **Code & Commits:** Identifiers, Socket events, and Git commit messages in English.
   - **Docs & Chat:** Match user's language (Vietnamese with English technical/domain terms and headings).

5. **Strict Workspace Hygiene (Anti-Pollution):**
   - Never write temporary scripts, cropped test images, or pre-composite previews inside the project repository (`frontend/`, `backend/`, `spec/`, `scripts/`, or root).
   - Store all temporary Python analysis/composite scripts and intermediate renders exclusively inside `<appDataDir>/brain/<conversation-id>/scratch/`.
