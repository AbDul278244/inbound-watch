# Inbound Watch

**A procurement dashboard for identifying purchase orders at risk of delay.**

Inbound Watch helps procurement and order-operations teams quickly identify late inbound orders, understand their risk, and prioritize follow-up with suppliers.

[**Live Demo**](ADD_YOUR_DEPLOYED_VERCEL_URL_HERE) · [**Source Code**](https://github.com/AbDul278244/inbound-watch)

> Replace the live demo placeholder with your actual Vercel deployment URL before publishing.

## Overview

In a B2B marketplace, buyers manage purchase orders across multiple suppliers, carriers, and shipping lanes. When an order is delayed, important information can be scattered across updates and operational workflows.

Inbound Watch brings purchase orders into a single triage workspace, helping users answer:

- Which purchase orders are most likely to arrive late?
- How many orders are at high, medium, or low risk?
- What value is tied up in delayed or at-risk orders?
- Which supplier or order needs attention first?

## Features

### Risk Overview
- High, medium, and low risk summaries
- Value-at-risk metric
- Risk distribution visualization
- Clickable risk summaries to filter orders

### Purchase Order Management
- Search by purchase order, supplier, item, or shipping lane
- Filter orders by risk level
- Sort by risk, supplier, promised date, or order value
- View detailed order information in a modal

### Order Actions
- Escalate an order to the supplier
- Mark an order as delivered
- Optimistic UI updates
- Rollback and error feedback when an action fails

### User Experience
- Loading, empty, and error states
- Responsive layout
- Accessible table and dialog interactions
- Keyboard navigation and visible focus states
- Reduced-motion support

## Tech Stack

| Category | Technologies |
|---|---|
| UI | React, TypeScript |
| Build Tool | Vite |
| Styling | CSS |
| Testing | Vitest, React Testing Library |
| Testing Environment | jsdom |

## Architecture

The application separates API simulation, state management, business logic, and presentation.

```text
src/
├── api.ts
├── data/
│   └── orders.ts
├── hooks/
│   └── useOrders.ts
├── lib/
│   ├── risk.ts
│   └── query.ts
├── components/
├── App.tsx
└── ...
```

### Data Flow

```text
Simulated API
     ↓
useOrders hook
     ↓
Application state
     ↓
Search / Filter / Sort
     ↓
Dashboard and Order Table
     ↓
User actions
     ↓
Optimistic update or rollback
```

## Engineering Decisions

### Separate business logic from UI
Risk calculation and search/filter/sort logic are kept in pure functions. This makes the logic easier to test and maintain independently of React components.

### Use derived state
Risk summaries and filtered rows are calculated from the current order data instead of storing duplicate state. This reduces the chance of inconsistent UI values.

### Store the selected order ID
The detail view stores the selected order's ID rather than a separate order object, so it can display the latest state after updates.

### Handle optimistic updates
Order actions update the interface immediately. If the simulated API request fails, the previous state is restored and the user receives feedback.

### Build with accessibility in mind
The interface uses semantic table markup, keyboard-accessible controls, dialog behavior, visible focus states, and live announcements for important updates.

## Run Locally

### Prerequisites
- Node.js
- npm

### Installation

```bash
git clone https://github.com/AbDul278244/inbound-watch.git
cd inbound-watch
npm install
```

### Start the development server

```bash
npm run dev
```

### Run tests

```bash
npm test
```

### Create a production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Demo Scenarios

The application includes simulated API failure scenarios for testing error handling:

| Scenario | URL parameter |
|---|---|
| Simulate loading failure | `?fail=load` |
| Simulate save failure | `?fail=save` |

Add the parameter to the deployed URL or local development URL to explore the corresponding error state.

## Current Limitations

- Data is simulated and stored in memory.
- Changes reset when the page is refreshed.
- Risk scoring uses a simplified rule based on delay and customs holds.
- The application is designed for a small dataset and does not currently include pagination or virtualization.
- Automated tests cover selected business logic and UI flows; end-to-end testing is not currently included.

## Future Improvements

- Connect to a real backend and persistent database
- Add URL-synchronized filters for shareable views
- Introduce more advanced risk signals and supplier insights
- Add bulk order actions
- Add end-to-end tests with Playwright
- Expand accessibility testing

---

Built as a portfolio project to demonstrate React and TypeScript application architecture, state management, reusable UI, testing, accessibility, and practical business problem-solving.
