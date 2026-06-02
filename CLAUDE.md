# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # dev server at http://localhost:4200
npm run build      # production build → dist/
npm test           # run Karma/Jasmine tests (opens Chrome)
npm run watch      # dev build with watch mode
```

Run a single spec file by pointing Karma at it via `ng test --include`:
```bash
npx ng test --include src/app/services/users.service.spec.ts
```

## Architecture

**Angular 18, fully standalone** — no `NgModule` anywhere. Every component is declared with `standalone: true` and imports its own dependencies directly.

**Entry points**
- Bootstrap: `src/main.ts` → `AppComponent` via `src/app/app.config.ts`
- `app.config.ts` is the single place to register global providers (`provideHttpClient`, `provideRouter`, interceptors, etc.)
- `app.routes.ts` holds the route table (currently empty — all content is rendered directly in `AppComponent`).

**Component structure**
- `AppComponent` is the shell; it directly embeds `<app-demo>` (no router outlet in use yet).
- `src/app/demo/` is the active sandbox component — this is where new Angular concepts are tried out.
- New demo/experiment components should be created under `src/app/` and imported into `AppComponent` or `DemoComponent` as needed.

**HTTP / mock layer**
- `HttpClient` is registered in `app.config.ts` via `provideHttpClient(withInterceptors([mockUsersInterceptor]))`.
- `src/app/interceptors/mock-users.interceptor.ts` intercepts all `/api/users` requests and serves an in-memory store — no real backend needed. Mutations (POST/PUT/DELETE) modify the store for the lifetime of the page session.
- `src/app/services/users.service.ts` is the typed CRUD service consuming that mock API.
- `src/app/models/user.model.ts` defines the `User` interface shared by the service and interceptor.

**Conventions**
- Use `inject()` instead of constructor injection for new code.
- `readonly` is used on component properties that should not be reassigned after construction (TypeScript enforces this at compile time — see `AppComponent` for examples).
- Arrow class properties vs regular methods: arrow properties are initialized after `super()`, so calling them in the constructor body requires care in strict mode (see comments in `DemoComponent`).
