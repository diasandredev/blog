# Post Ideas & Editorial Backlog

Working backlog of engineering articles to write. Kept outside `src/content/blog/` so it is never published automatically.

---

## 1. OpenBot vs. Hermes: Practical Experience Running Both
- **Topic:** AI Tooling
- **Tags:** `AI`, `Tooling`, `Agents`
- **Angle:** Real-world comparison from daily usage—what actually works, where each one breaks down, ergonomics, reliability, and when one is clearly better than the other.
- **Outline ideas:**
  - Context: what I needed from an agent/bot workflow day to day
  - Head-to-head comparison table (setup, latency, reliability, extensibility, friction points)
  - What surprised me (good and bad) in OpenBot vs. Hermes
  - Final verdict: which one stuck in my workflow and why

---

## 2. Rewriting iFood's Multi-Billion BRL Payments Flow with DDD and Koffee
- **Topic:** Architecture
- **Tags:** `Kotlin`, `DDD`, `Payments`, `Backend`
- **Angle:** The real challenges of rewriting a mission-critical financial flow moving billions of BRL—migrating safely without downtime or money-movement bugs, using Domain-Driven Design and **Koffee** (iFood Pago's DDD library).
- **Outline ideas:**
  - Why rewriting a live payout/payments flow is fundamentally different from a normal refactor (idempotency, reconciliation, zero tolerance for silent errors)
  - Where DDD actually helped vs. where it adds unnecessary ceremony
  - How Koffee shaped domain modeling, boundaries, and invariants in Kotlin
  - Rollout strategy, shadow testing / parity checks, and hardest production lessons

---

## 3. The AI Delivery Challenge: Ensuring Output Follows Standards and Matches the Plan
- **Topic:** AI Engineering
- **Tags:** `AI`, `Engineering`, `Code Review`, `Quality`
- **Angle:** Generating code with AI is easy; guaranteeing that the delivered change respects team architecture, conventions, and the original plan is the real bottleneck.
- **Outline ideas:**
  - Why AI-assisted PRs drift from team patterns even when tests pass
  - Guardrails that actually work (linters, architecture tests, review checklists, explicit constraints, smaller verification loops)
  - Shifting the engineer's role from typing code to defining boundaries and verifying intent
  - Practical workflow I use across teams

---

## 4. Specs — To Use or Not to Use: My Bad Experience with SDD
- **Topic:** AI Engineering
- **Tags:** `AI`, `SDD`, `Architecture`, `Opinion`
- **Angle:** An honest, contrarian take on Spec-Driven Development (SDD)—why heavy upfront specs broke down in practice, where the friction came from, and what lighter alternative actually worked better.
- **Outline ideas:**
  - What promised to be great about SDD on paper
  - What actually happened in practice (spec drift, ceremony overhead, false confidence, slow feedback loops)
  - When lightweight specs/contracts *do* make sense vs. when SDD actively slows you down
  - What I do instead today

---

## 5. Why I Built `oh-my-ifood` (and Where It Beats `oh-my-openagent`)
- **Topic:** Developer Tooling
- **Tags:** `AI`, `OpenCode`, `Tooling`, `Leadership`
- **Angle:** The story behind creating an internal OpenCode orchestration plugin adopted by 50+ engineers across multiple teams—what gaps existed in `oh-my-openagent` and the design decisions that made `oh-my-ifood` stick.
- **Outline ideas:**
  - The problem: friction and inconsistencies when scaling AI workflows across ~30+ engineers
  - Concrete limitations I hit with `oh-my-openagent`
  - Key architectural/UX improvements in `oh-my-ifood`
  - Lessons from internal adoption (50+ devs across teams): what makes engineers actually keep using an internal tool

---

## 6. Optimizing AI Model Cost-Benefit Across Engineering Teams
- **Topic:** Engineering Leadership
- **Tags:** `AI`, `FinOps`, `Leadership`, `Models`
- **Angle:** Practical playbook for routing tasks across models so teams get high-quality output without burning budget on frontier models for trivial work.
- **Outline ideas:**
  - The cost trap: defaulting every task to the most expensive model
  - Task-to-model tiering (when cheap/fast models win vs. when reasoning/frontier models pay for themselves)
  - Prompting, context hygiene, and workflow changes that cut token waste
  - Measurable impact across teams and how to keep quality high while lowering spend
