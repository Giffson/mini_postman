# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server at http://localhost:5173/mini_postman/
npm run build      # Production build → dist/
npm run lint       # ESLint (no --fix by default)
npm run preview    # Preview production build locally
npm run deploy     # Build + publish to GitHub Pages (gh-pages -d dist)
```

There is no test suite. `@types/react` and `@types/react-dom` are installed but the codebase is plain JavaScript (`.jsx`), not TypeScript.

## Architecture

**MiniPostman** is a Postman-like API testing client. The app is a pure client-side SPA deployed to GitHub Pages at `/mini_postman/` — the Vite `base` and React Router `basename` are both set to `/mini_postman/`.

### Routing & State Threading

The route tree is deeply nested and uses React Router's `useOutletContext` as the primary state-passing mechanism — there is no global state library:

```
/                    → Login (fake auth, 800ms timeout → navigate to /dashboard)
/dashboard           → Dashboard (owns recentRequests state)
  /workspace         → Workspace (owns all request state: params, headers, body, type, method, apiURL)
    /params          → Params  ─┐
    /headers         → Headers  │  receive state via useOutletContext()
    /body            → Body    ─┘
    /auth            → Auth
```

- `Dashboard` passes `{ recentRequests, setRecentRequests }` via `<Outlet context={...} />`
- `Workspace` consumes that context and passes its own `{ params, setParams, headers, setHeaders, body, setBody, type, setType }` to its child `<Outlet>`
- The nested route components (`Params`, `Headers`, `Body`, `Auth`) call `useOutletContext()` to get their slice of state

### Key Patterns & Gotchas

**Infinite loop guard in Workspace**: `params` state drives the query string in `apiURL`, but `apiURL` must not be a dependency of that effect or it triggers an infinite loop. A `useRef` (`prevParamsRef`) tracks whether `params` actually changed so the effect only runs when params — not the URL — updates. Do not add `apiURL` to that effect's dependency array.

**Auth applies to headers state**: `Auth.jsx` does not call `sendRequest` directly. It calls `setHeaders` via context to inject auth headers (Bearer token, Basic credentials, API Key) into the shared headers array. This means auth state is part of the `headers` array in Workspace, not a separate field.

**Inline sub-components in Workspace.jsx**: `MethodSelect`, `Spinner`, `ResponseBox`, and `Chip` are defined at the bottom of `Workspace.jsx` and are not exported. They are co-located intentionally — do not move them to separate files without a reason.

**Tailwind v4**: Uses `@tailwindcss/vite` plugin — there is no `tailwind.config.js`. All Tailwind configuration happens in `vite.config.js` and `src/index.css`.

**Duplicated constants**: `METHOD_COLORS` (HTTP method → Tailwind color class) is defined separately in `Workspace.jsx`, `Sidebar.jsx`, and `Header.jsx`. If you update one, update all three.

**No persistence**: Request history (`recentRequests`) is in-memory only and is lost on page refresh. Collections in `Sidebar.jsx` are hardcoded sample data (`SAMPLE_COLLECTIONS`). The same applies to the search list in `Header.jsx` (`SAMPLE_REQUESTS`).

### HTTP Hook

`src/hooks/useFetchAPI.js` wraps axios. It sets `validateStatus: () => true` so all HTTP status codes (including 4xx/5xx) resolve rather than reject — the response object is always populated, never thrown. Network-level failures (no connection, DNS failure) still go to the catch block.
