# Meme Broker

A modern cryptocurrency screener web application with a built-in High-Frequency Terminal and Dashboard, built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **shadcn/ui**, powered by the **CoinGecko API**.

## Tech Stack

| Category           | Technology                                                                                          |
| ------------------ | --------------------------------------------------------------------------------------------------- |
| Framework          | [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components, Partial Prefetching)     |
| UI Library         | [React 19](https://react.dev) + [shadcn/ui](https://ui.shadcn.com) (`base-nova` / `@base-ui/react`) |
| Styling            | [Tailwind CSS v4](https://tailwindcss.com) (`@tailwindcss/turbopack`, `tw-animate-css`)             |
| Icons & Typography | [Lucide React](https://lucide.dev), Geist Sans & Geist Mono                                         |
| Language           | [TypeScript 5](https://www.typescriptlang.org) (`strict` mode)                                      |
| Package Manager    | [Bun](https://bun.sh) (`bun@1.3.11`)                                                                |
| Market Data        | [CoinGecko API](https://www.coingecko.com/en/api)                                                   |

## Features

- **Dark-First Terminal Interface** — Custom dark palette (`#000510` / `#0f1316`) with modular styling and custom scrollbars designed for high-density market data.
- **Market Dashboard** — Overview cards, trending coins feed, and category breakdowns structured in a responsive grid layout.
- **Reusable Data Table** — Strongly typed, generic `DataTable` component built on shadcn/ui table primitives for rendering market metrics.
- **CoinGecko Asset Integration** — Preconfigured remote image optimization for `assets.coingecko.com` and typed CoinGecko domain models (`models/`).
- **Modern Next.js 16 Runtime** — Leverages `cacheComponents`, `partialPrefetching`, and Turbopack CSS loading out of the box.

## Project Structure

```text
meme-broker/
├── app/
│   ├── css/
│   │   ├── base/             # Theme tokens (`theme.css`) and base reset (`reset.css`)
│   │   ├── components/       # Global UI utilities (`badge.css`, `header.css`, `search-modal.css`)
│   │   ├── features/         # Feature utilities (`categories.css`, `chart.css`, `coins.css`, `converter.css`, `market.css`)
│   │   └── utilities/        # Layout and helper utilities (`layout.css`, `helpers.css`)
│   ├── globals.css           # Layered CSS entry manifest
│   ├── layout.tsx            # Root layout, metadata template, and persistent Header
│   └── page.tsx              # Home dashboard composition root binding ViewModels to Views
├── models/
│   ├── coins.model.ts        # Coin and trending market domain interfaces
│   ├── common.model.ts       # Shared query, navigation, and pool contracts
│   ├── data-table.model.ts   # Generic DataTable column and prop contracts
│   └── index.ts              # Barrel export for all domain models
├── viewmodels/
│   ├── header.viewmodel.ts   # Navigation state and active-route ViewModel
│   └── home.viewmodel.ts     # Home dashboard presentation ViewModel
├── views/
│   ├── coins/
│   │   └── coin-overview.tsx # Featured coin overview widget
│   └── components/
│       ├── ui/               # Reusable shadcn/ui primitives (button, table)
│       ├── data-table.tsx    # Generic typed data table component
│       └── header.tsx        # Top navigation bar and search modal trigger
├── hooks/                    # Generic UI and browser hooks
├── lib/
│   ├── fonts.ts              # Next.js font configuration (`Geist` & `Geist_Mono`)
│   └── utils.ts              # Shared utilities (`cn` class-name helper)
├── public/                   # Static SVG assets
├── agents.md                 # AI agent and engineering guidelines
├── components.json           # shadcn/ui configuration (`base-nova`)
├── next.config.ts            # Next.js 16 configuration
└── package.json              # Scripts and dependencies
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) `>= 1.3.x`
- A [CoinGecko API](https://www.coingecko.com/en/api) key

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/nuhptr/meme-broker.git
   cd meme-broker
   ```

2. Install dependencies:

   ```bash
   bun install
   ```

3. Configure environment variables by creating `.env.local` in the project root:

   ```env
   COINGECKO_BASE_URL=https://api.coingecko.com/api/v3
   COINGECKO_API_KEY=your_server_api_key
   NEXT_PUBLIC_COINGECKO_API_KEY=your_public_api_key
   ```

4. Start the development server:

   ```bash
   bun dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command                | Description                                          |
| ---------------------- | ---------------------------------------------------- |
| `bun dev`              | Start the Next.js development server with Turbopack  |
| `bun run build`        | Create an optimized production build                 |
| `bun run start`        | Start the production server                          |
| `bun run lint`         | Run ESLint (`eslint-config-next` + TypeScript rules) |
| `bun run format`       | Format codebase using Prettier                       |
| `bun run format:check` | Check code formatting with Prettier                  |

## Architecture Notes (MVVM)

This project follows a pragmatic **MVVM** architecture with unidirectional dependencies (`views → viewmodels → (services) → repositories → models`):

- **`views/`** — Pure UI rendering (`views/components/` for shared & shadcn/ui primitives, `views/<feature>/` for feature-specific views).
- **`viewmodels/`** — Feature/domain presentation logic and state bound to routes or views (e.g., `useHeaderViewModel`, `getHomeViewModel`).
- **`hooks/`** — Generic, domain-agnostic UI and browser hooks (e.g., `useDebounce`, `useKeyboardShortcut`, `useMediaQuery`), aligned with shadcn/ui's `@/hooks` alias.
- **`models/`** — Explicit TypeScript domain contracts and interfaces exported via `@/models`.
- **`repositories/` _(add when integrating live APIs / WebSockets)_** — Data access layer isolating external I/O (CoinGecko REST API, WebSocket streams, caching/revalidation, raw-to-model mapping) so providers can be swapped or mocked without touching ViewModels or Views.
- **`services/` _(add only for reusable pure domain logic)_** — Shared business calculations across ViewModels (e.g., currency conversion, extreme-decimal meme-coin price formatting, OHLC aggregation, gainers/losers ranking). Avoid empty pass-through services.

## Contributing & Engineering Rules

All contributors and AI coding agents should follow the conventions defined in [`agents.md`](./agents.md), including Bun usage, SOLID architecture boundaries, Tailwind CSS v4 canonical classes, Conventional Commits, and the simplified Git-Flow workflow.
