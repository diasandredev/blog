---
title: "Designing an Offline-First Personal Finance Tracker with IndexedDB and Firestore"
description: "Architectural notes behind My Precious: using IndexedDB as the local source of truth, batching and deduplicating offline mutations, isolating Firestore data, and handling exchange-rate gaps."
slug: "my-precious"
date: 2025-12-26T21:25:08.927Z
updatedDate: 2026-01-25T10:00:00.000Z
topic: "Architecture"
tags: ["TypeScript", "React", "Firebase", "Offline-First"]
draft: false
projectSlug: "my-precious"
---

Most personal finance web apps treat the browser as a thin view over a remote API: every transaction you log waits on a network round-trip, and opening the app on a spotty connection means staring at spinners.

When I built **[My Precious](https://my-prec10us.netlify.app/)**, I inverted that model. The browser's local database is the primary source of truth, and the cloud backend exists strictly for durable backup and cross-device synchronization.

## Architecture overview

The application is a React + TypeScript Single Page Application built with Vite. Each layer has a narrow responsibility:

| Layer | Technology | Responsibility |
| :--- | :--- | :--- |
| UI & State | React (Hooks, Context), Tailwind CSS, shadcn/ui | Instant local rendering and optimistic interaction |
| Local Store | IndexedDB (via `idb`) | Single Source of Truth (SSOT) for all reads and writes |
| Cloud Sync | Firebase Auth & Firestore | Cross-device replication and isolated per-user backup |
| Visualization | Recharts & Chart.js | Cash flow, allocation, and net-worth time series |

## Offline-first reads and the sync engine

Rather than calling Firestore directly from UI components, every user action—creating a transaction, updating an account snapshot, or editing a category—writes straight to **IndexedDB** first. Because local writes resolve in milliseconds, the interface stays responsive without blocking loading states.

To keep Firestore eventually consistent without burning read/write quota, a background sync engine (`services/sync.ts`) manages an append-only **`action_queue`** store inside IndexedDB:

1. **Local commit + enqueue:** Each mutation updates the local object store and appends a lightweight action record to `action_queue`.
2. **Connectivity detection:** When the browser is online, the sync worker flushes queued items to Firestore in batches rather than firing one request per click.
3. **Deduplication and compaction:** If you edit the same transaction or account balance ten times while offline, the queue compacts those mutations before flushing—sending only the final state. This cuts both bandwidth usage and Firestore write costs.

> **Trade-off:** Making IndexedDB the local SSOT dramatically improves perceived performance and cuts Firestore costs, but requires strict cache hygiene on shared devices. On sign-out, the app explicitly wipes the local IndexedDB database so no financial records remain on disk.

## Firestore data isolation and authentication

Authentication is handled through **Firebase Authentication** (Google Sign-In and email/password). In Firestore, all user data is scoped under an isolated document root:

```text
users/{uid}/accounts/{accountId}
users/{uid}/transactions/{transactionId}
users/{uid}/snapshots/{date}
```

Scoping every collection under `users/{uid}` keeps Firestore Security Rules straightforward (`request.auth.uid == uid`), avoids cross-tenant query leaks, and makes per-user export or deletion predictable.

## Handling multi-currency rates and missing market days

Tracking net worth across BRL, USD, EUR, and crypto requires historical exchange rates—not just today's spot price. The app integrates with `AwesomeAPI` using BRL as the base currency.

The practical catch with historical quotes is that financial APIs frequently return empty responses for weekends and market holidays. To prevent gaps in net-worth evolution charts, the rate resolver implements a **bounded recursive fallback**:

1. Request the exchange rate for target date `D`.
2. If no quote exists (weekend/holiday), retry with `D - 1 day`.
3. Stop after 7 consecutive days to avoid infinite loops and surface an explicit fallback state.

This keeps historical net-worth snapshots continuous without requiring manual overrides.

## Domain model: daily snapshots over derived balances

One design decision that simplified projections and charts was storing **daily account snapshots** alongside transactions:

- **Accounts** record point-in-time balance "photographs" across checking accounts, investments, and physical wallets, with manual reconciliation when needed.
- **Calendar & Recurring entries** project fixed income and expenses forward; estimated values can be adjusted to actuals once settled.
- **Statement importer** parses bank exports (PDF/CSV from institutions like C6 Bank and XP) into categorized transactions to reduce manual entry.
- **Configurable alerts** evaluate category spending against user-defined thresholds (*Info*, *Good*, *Warning*, *Critical*)—for example, flagging when leisure spending crosses 80% of its monthly cap.

## What worked well

- **Local-first UX feels noticeably faster** than standard SPA-over-Firestore patterns, especially when entering multiple transactions back to back.
- **Batching and compacting `action_queue`** kept Firestore write volume minimal even during heavy editing sessions.
- **Clear separation between local storage and cloud sync** made it straightforward to reason about offline behavior and logout cleanup.

You can try the live application at **[my-prec10us.netlify.app](https://my-prec10us.netlify.app/)**.
