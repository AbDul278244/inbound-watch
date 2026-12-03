# inbound-watch
Triage workspace for purchase orders likely to arrive late. React + TypeScript, with search, filtering, sorting, optimistic actions and an accessible detail view.

# Inbound Watch

A triage workspace for **purchase orders that are likely to arrive late**.

**Live demo:** _add Vercel/Netlify link_ · **Run locally:** `npm install && npm run dev` · **Tests:** `npm test` · **Build:** `npm run build`

## Problem
On a B2B marketplace, buyers place orders with many suppliers across many shipping lanes. When an order slips, the buyer usually finds out too late because delay information is scattered across carrier updates and supplier emails. Inbound Watch puts every open purchase order in one ranked list so the most at-risk ones are on top.

## Intended user
A **procurement / order-operations coordinator** who starts the day asking: "Which orders will miss their promised date, how much money is tied up in them, and who do I chase first?"

## What it does
- **Dashboard:** risk counts (high / medium / low), value at risk, and a distribution bar. The counts double as filters.
- **Explore:** free-text search (PO, supplier, item, lane), risk filter, sort by risk, supplier, promised date or value.
- **Detail view:** modal drawer with lane, carrier, ETA vs promised date, and an activity log.
- **Actions that change state:** *Escalate to supplier* and *Mark delivered*. Optimistic update, rolled back with a message if the save fails.
- **Loading / empty / error states.** Demo the errors with `?fail=load` or `?fail=save` in the URL.
- **Responsive and accessible:** see below.

## Architecture
```
src/
  api.ts               simulated backend (latency, in-memory db, failure flags)
  data/orders.ts       seed data (dates are relative to today so the demo never goes stale)
  hooks/useOrders.ts   server-state: useReducer + optimistic update/rollback
  lib/risk.ts          pure business rule: delay -> risk level
  lib/query.ts         pure search / filter / sort
  components/          Summary, OrderTable, OrderDetail, States (presentational)
  App.tsx              owns UI state (query, selected id, toast) and wires it together
```
**Data flow:** `api` → `useOrders` (reducer) → `App` → derived `rows = applyQuery(orders, query)` → presentational components. User events flow back up as callbacks.

## Key decisions
- **State:** `useReducer` for server data, `useState` for UI state. Risk and sorted rows are *derived* (never stored), so they cannot drift out of sync.
- **Business logic outside components:** `riskOf` and `applyQuery` are pure functions, unit-tested without rendering.
- **Selected order stored as an id**, not an object, so the open detail view always reflects the latest state.
- **Native `<dialog>`** for the detail view: focus trap, Esc to close and inert background without a library. Focus returns to the trigger on close.
- **Accessible table:** real `<table>`, `aria-sort` on sortable headers, keyboard-reachable scroll region, `aria-pressed` filter buttons, live regions for result count and toasts, visible focus, `prefers-reduced-motion`.
- **Libraries:** React + TypeScript + Vite + Vitest + Testing Library. No UI kit, state library or CSS framework: the app is small and I wanted every decision to be explainable. Plain CSS with custom properties.

## Tradeoffs and assumptions
- Risk is a simple rule (days of slip, +1 for customs holds). A real system would use carrier signals and order value.
- No URL-synced filters, pagination or virtualization; ~20 rows does not need them.
- The "backend" is in-memory and resets on refresh.
- Tests cover the risk rule and three user flows; no e2e or visual tests.

## With more time
URL-synced filters (shareable views), TanStack Query + MSW for realistic data fetching, table virtualization, a supplier grouping view, bulk escalate, axe-core checks in CI, and Playwright e2e.

## If the app grew
Split by feature (`features/orders`, `features/suppliers`), move server state to TanStack Query, add a router for detail pages, and keep the pure domain logic in a shared package.
