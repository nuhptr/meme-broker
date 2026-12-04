<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Meme Broker — Agent & Engineering Rules

This document defines the mandatory conventions for AI coding agents and contributors working on **Meme Broker**.

## 1. Project Context & Stack

- **Runtime & Framework**: Next.js `16.4.5` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`) with React `19.3.0`.
- **Language**: TypeScript `5` with `strict: true` and path alias `@/*` mapped to `./*`.
- **Styling**: Tailwind CSS v4 (`@tailwindcss/turbopack`, `tw-animate-css`) with dark-first theme tokens in `app/css/base/theme.css` and layered stylesheets in `app/css/` (imported via `app/globals.css`).
- **UI Primitives**: shadcn/ui (`base-nova` style backed by `@base-ui/react`) in `views/components/ui/` and icons from `lucide-react`.
- **Data Source**: CoinGecko API (`assets.coingecko.com` configured in `next.config.ts`).

## 2. Package Manager

- **Always use `bun`** (`bun install`, `bun add`, `bun run`, `bunx`) for all package management and script execution.
- Never use `npm`, `yarn`, or `pnpm`. Keep `bun.lock` as the sole lockfile.

## 3. Architecture & SOLID Principles

Organize code with clean **MVVM / MVC** separation and enforce all five **SOLID** principles:

- **SRP (Single Responsibility Principle)**:
  - `models/` owns immutable domain contracts and explicit TypeScript type definitions (no ambient `.d.ts` domain models).
  - `viewmodels/`, `lib/`, and `hooks/` own API clients, data transformations, view-model logic, and reusable state.
  - `views/` (`views/components/` for shared/UI components, `views/<feature>/` for feature views) and `app/` own UI rendering and route composition without embedding heavy business logic or hardcoded domain datasets.
- **OCP (Open/Closed Principle)**: Extend UI primitives and data views via typed props, generics (e.g., `DataTableColumn<T>`), composition, and variants rather than modifying core internals.
- **LSP (Liskov Substitution Principle)**: Concrete data providers, adapters, and UI primitives must remain safely substitutable for their base contracts.
- **ISP (Interface Segregation Principle)**: Keep component props and domain interfaces narrow; pass only the typed slice each consumer actually needs.
- **DIP (Dependency Inversion Principle)**: High-level modules (pages, view-models, hooks, services) should depend on abstractions/interfaces rather than tightly coupled concrete implementations.

## 4. Next.js 16 & React 19 Conventions

- **Check Local Docs First**: Before using unfamiliar or recently changed Next.js 16 APIs (e.g., `cacheComponents`, `use cache`, `partialPrefetching`, typed `LayoutProps` / `PageProps`), consult `node_modules/next/dist/docs/`.
- **Server Components by Default**: Keep routes and components as React Server Components unless browser APIs, event handlers, or React state/effects require `"use client"`.
- **Media & Navigation**: Use `next/image` (add new remote hosts to `images.remotePatterns` in `next.config.ts`) and `next/link` for internal navigation.
- **Environment & Security**:
  - Never commit `.env.local` or hardcode API keys.
  - Keep `COINGECKO_API_KEY` server-only; only expose intentionally public values via `NEXT_PUBLIC_*`.

## 5. Styling & Tailwind CSS v4 Standards

- **Resolve All `canonicalSuggestion` Warnings**: Always use Tailwind CSS v4 canonical utilities (e.g., `size-*` instead of `w-* h-*`, `bg-linear-to-*` instead of `bg-gradient-to-*`, `shrink-0` instead of `flex-shrink-0`, canonical spacing scale tokens instead of arbitrary pixel values).
- **Theme Tokens**: Use the semantic and brand tokens defined in `app/css/base/theme.css` (`@theme inline`) rather than raw hex values inside components.
- **Class Composition**: Use `cn()` from `@/lib/utils` for conditional classes and reuse primitives from `@/views/components/ui/`.

## 6. Code Quality & Documentation

- **Strict TypeScript**: Avoid `any`; define shared domain contracts in `models/`.
- **JSDoc Documentation**: Document exported modules, interfaces, hooks, services, utilities, and components using JSDoc (`/** ... */`).
- **Verification**: Run `bun run lint` (and `bun run build` when touching routes, config, or types) before finalizing changes.

## 7. Repository Naming & Git Workflow

- **Lowercase Documentation Files**: Always keep `readme.md` and `agents.md` lowercase in both the filesystem and the Git index (never `README.md` or `AGENTS.md`).
- **Natural Kebab-Case Naming**: Use lowercase kebab-case for files and directories without artificial numeric or alphabetical prefixes (`01-`, `a-`, etc.).
- **Conventional Commits v1.0.0**:
  - Format: `<type>[optional scope]: <description>` (lowercase imperative subject, no trailing period).
  - Include the AI co-author trailer (preceded by a blank line) on AI-assisted commits:

    ```text
    Co-authored-by: Gemini <gemini@google.com>
    ```

- **Simplified Git-Flow**:
  - Keep `main` clean and release-ready; do not create a permanent `develop` branch.
  - Branch from `main` using short-lived kebab-case branches: `feature/<name>`, `fix/<name>`, `hotfix/<name>`, `docs/<name>`, `chore/<name>`, or `release/<version>`.
  - Merge via Pull Request after explicit user confirmation; do not auto-delete merged branches.
  - Run `git push` only when explicitly requested by the user.
