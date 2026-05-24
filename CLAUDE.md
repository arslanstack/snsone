# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Laravel 13 + React 19 + Inertia.js starter kit. The PHP backend and React frontend communicate exclusively through Inertia.js (no separate REST/GraphQL API). Authentication is handled by Laravel Fortify (login, register, password reset, 2FA) and Laravel Passkeys.

## Commands

### Development
```bash
composer run dev        # Start PHP server + queue listener + Vite concurrently
composer run setup      # Initial setup: install deps, generate key, migrate, build assets
```

### Testing
```bash
composer run test                                    # Lint check + full PHP test suite
php artisan test                                     # PHP tests only
./vendor/bin/pest tests/Feature/Auth/AuthenticationTest.php  # Single test file
./vendor/bin/pest --filter "test name"              # Run a specific test by name
```

### Linting & Formatting
```bash
composer run lint        # Auto-fix PHP style with Pint (Laravel preset)
composer run lint:check  # Check PHP style without fixing
npm run lint             # ESLint auto-fix
npm run lint:check       # ESLint check only
npm run format           # Prettier auto-fix (resources/ directory)
npm run format:check     # Prettier check only
npm run types:check      # TypeScript type-check (no emit)
```

### Frontend Build
```bash
npm run build            # Production Vite build
npm run build:ssr        # SSR build
```

### Full CI Check
```bash
composer run ci:check    # Runs lint:check + format:check + types:check + tests
```

## Architecture

### Inertia.js Page–Layout Routing
`resources/js/app.tsx` maps page names to layouts automatically:
- `welcome` → no layout (standalone)
- `auth/*` → `AuthLayout`
- `settings/*` → `[AppLayout, SettingsLayout]` (nested)
- everything else → `AppLayout`

New pages follow `resources/js/pages/<name>.tsx` and are rendered from PHP via `Inertia::render('page-name', $props)`.

### Shared Inertia Props
`HandleInertiaRequests` middleware shares `name`, `auth.user`, and `sidebarOpen` to all pages. These are typed in `resources/js/types/global.d.ts` via the `InertiaConfig.sharedPageProps` interface.

### Laravel Wayfinder (Type-Safe Routes)
Auto-generated TypeScript route bindings live in `resources/js/routes/` and `resources/js/actions/`. These are regenerated automatically by Vite on every route change. Import them as:
```ts
import { dashboard } from '@/routes';
// Use: router.visit(dashboard.url()) or <Link href={dashboard.url()}>
```

Never hard-code route URLs in frontend code — always use the Wayfinder bindings.

### UI Components
Shadcn/ui components (New York style, Radix UI primitives) are in `resources/js/components/ui/`. The `@/` path alias maps to `resources/js/`. Tailwind CSS v4 is configured via Vite plugin; styles are in `resources/css/app.css`.

### Authentication Architecture
- **Fortify** handles all auth flows; views are registered in `FortifyServiceProvider` as Inertia responses
- **Passkeys** support is integrated via `@laravel/passkeys` (see `manage-passkeys.tsx` and `resources/js/components/passkey-*.tsx`)
- **2FA** flow uses `manage-two-factor.tsx` and `use-two-factor-auth.ts` hook
- Rate limiting is configured per-feature in `FortifyServiceProvider::configureRateLimiting()`

### Testing
Tests use Pest (PHPUnit wrapper). The test environment uses SQLite in-memory (`DB_DATABASE=:memory:`). Feature tests are in `tests/Feature/`; unit tests in `tests/Unit/`. Pest helpers and base setup are in `tests/Pest.php`.

### Database
Default database is SQLite (`database/database.sqlite`). Schema includes users, cache, jobs, passkeys tables, and a two_factor_columns migration.
