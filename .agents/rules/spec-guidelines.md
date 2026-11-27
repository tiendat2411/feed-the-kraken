---
trigger: model_decision
description: Apply when creating, updating, or reviewing specification documents in spec/features/ (Business Requirements, Use Cases, Entity Models, and Acceptance Criteria).
---

# SPECIFICATION AUTHORING GUIDELINES (4-TIER SDD)

## 1. Core Principles
- **Clarity & Testability:** Write unambiguous, measurable technical specifications in Vietnamese with English headings and domain identifiers.
- **File Separation:** Keep each Business Requirement (`BR`), Use Case (`UC`), and Entity (`ENT`) in its own dedicated `.md` file under `spec/features/<feature-id>/` (`spec.md`, `use-cases/`, `entities/`).

## 2. The 4-Tier Hierarchy
1. **Tier 1 — Business Requirement (`BR-XXX`):** Purpose, scope (`In Scope` / `Out of Scope`), constraints, and linked Use Cases.
2. **Tier 2 — Use Case (`UC-XXX`):** Actor, trigger, preconditions, main flow, exception flows, postconditions, and **Realtime & Reconnection behavior** (Socket events, target recipients, F5/disconnect recovery).
3. **Tier 3 — Entity Model (`ENT-XXX`):** Fields table (`Field`, `Type`, `Required`, `Validation`, `Description`), state lifecycle transitions, and **Domain Invariants** (rules that must always hold).
4. **Tier 4 — Acceptance Criteria (`AC-X` inside `UC-XXX`):** Deterministic `Given` / `When` / `Then` scenarios covering both happy paths and edge cases.
