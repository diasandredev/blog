---
title: "Building Next Stop: Pairing a Kanban Itinerary with a Context-Aware Map"
description: "Why spreadsheets break down for multi-city trips, and how Next Stop links drag-and-drop scheduling, MapLibre GL daily routing, and Firebase real-time collaboration."
slug: "introducing-next-stop-travel-planner"
date: 2026-01-25T14:30:00.000Z
topic: "Projects"
tags: ["TypeScript", "React", "Firebase", "UX"]
draft: false
projectSlug: "next-stop"
---

Planning a multi-city trip usually fragments across three disconnected tools: a spreadsheet for daily schedules, a folder of browser tabs for bookings, and a cluttered cloud of saved pins on Google Maps. The friction appears as soon as plans shift—moving a museum visit from Monday to Tuesday doesn't tell you whether your dinner reservation is now on the opposite side of town.

I built **[Next Stop](https://next-stop-planner.netlify.app/)** to keep temporal planning (what happens on each day) and spatial planning (where everything actually sits on the map) synchronized in a single interface.

## Core design: linking time and geography

Most travel apps show either a list of activities or a map of every saved pin at once. Next Stop treats the itinerary and the map as two views over the same structured state.

### 1. Day-by-day Kanban itinerary

Instead of generic workflow columns, each column represents a day of the trip. Activities are cards with multi-currency cost estimates, checklists, notes, and time slots. Reordering a day or moving an activity across days is a single drag-and-drop interaction built on `@dnd-kit/core`.

### 2. Context-aware map routing

Because the map subscribes directly to the active board state, every schedule change updates the geography immediately:

- **Color-coded daily routes:** Each day renders its own route layer (e.g., Monday in blue, Tuesday in green), making inefficient zig-zagging across a city obvious at a glance.
- **City-scoped dashboards:** Multi-city trips (such as London -> Paris) isolate each destination into its own dashboard, automatically filtering the map to the active city.
- **Accommodation anchoring:** Each city dashboard supports a dedicated hotel/Airbnb anchor searched via Google Places API, visually grounding every daily route around where you actually sleep.
- **Bidirectional markers:** Selecting a marker opens the underlying activity details without forcing a context switch out of map view.

### 3. Real-time collaboration and offline export

Group trips break quickly when people edit stale copies of a document. Next Stop runs on **Firebase**, enabling live state synchronization across collaborators with explicit `View` and `Edit` permission levels.

For moments when international roaming drops out, a one-click **PDF export** compiles the entire trip—grouped by city and day—into a clean offline reference.

## Stack and technical choices

Every dependency was chosen to keep rendering predictable and the bundle maintainable:

| Concern | Choice | Why |
| :--- | :--- | :--- |
| Application | React + TypeScript (Vite) | Strict contracts across board, map, and Firebase models |
| UI System | Tailwind CSS + shadcn/ui | Accessible primitives without fighting heavy theme overrides |
| Mapping | MapLibre GL | Smooth vector rendering and custom per-day route layers |
| Drag & Drop | `@dnd-kit/core` | Accessible keyboard + pointer sorting across multi-column boards |
| Async & Cache | TanStack Query | Clean separation of server state and optimistic UI updates |
| Backend | Firebase | Low-latency real-time sync and granular trip sharing |

## Try it out

Next Stop is live at **[next-stop-planner.netlify.app](https://next-stop-planner.netlify.app/login)**—you can sign in with email or Google and start mapping a trip right away.
