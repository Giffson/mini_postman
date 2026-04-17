# MiniPostman — API Client

A developer-focused, Postman-like API client built with React + Vite + Tailwind CSS.

## 🚀 Getting Started

```bash
cd client
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

---

## 🛠️ What Was Fixed

### Bugs Fixed
| # | File | Issue | Fix |
|---|------|-------|-----|
| 1 | `package.json` | `axios` missing from dependencies | Added `axios` |
| 2 | `Headers.jsx` & `Params.jsx` | Wrong import casing `inputs` → `Inputs` (fails on Linux) | Fixed to `../common/Inputs` |
| 3 | `Workspace.jsx` | `useEffect` infinite loop — `api` was read & written inside `[params, api]` dep array | Used a `ref` to track prev params; URL is only updated when params actually change |
| 4 | `Inputs.jsx` | `alert('clicked')` debug code in `handleAdd` | Removed |
| 5 | `App.jsx` | Unused imports of `Params`, `Headers`, `Body`, `Auth` at top level | Removed; these are only used as `<Route>` elements |

### Missing UI Added
| Component | Before | After |
|-----------|--------|-------|
| `Auth.jsx` | `<div>Auth</div>` | Full Bearer Token / Basic Auth / API Key auth panel with apply logic |
| `Sidebar.jsx` | Plain text "Sidebar" | Collections tree + request history, responsive |
| `Login.jsx` | Unstyled `<h3>LOGIN</h3>` | Full styled login form with email/password, show/hide, loading state |
| `ResponseBox` | Incomplete JSX (cut off) | Complete response panel: status badge, time, size, body, response headers table |
| `NotFound.jsx` | Didn't exist | 404 catch-all route page added |

### Responsiveness
- Header is fully responsive; mobile search overlay with filtered request list
- Sidebar hidden on mobile (drawer pattern for future)  
- URL bar and tabs scroll horizontally on small screens
- Request tab content area has max-height + scroll
- Response panel flexes to fill remaining height

### UX Improvements
- CodeBox: line numbers, Format (prettify JSON) button, Copy button, auto-resize
- Inputs: hover-reveal delete button, column headers, "Add variable" replaces broken "Add a variable" with alert
- Method dropdown now includes HEAD and OPTIONS
- Response panel: Body / Headers tabs, loading spinner, empty state illustration
- Header count badge on "headers" tab when headers are set
- Auth panel: toggle password visibility, apply to headers state, clear button

---

## 📂 Project Structure

```
client/
├── src/
│   ├── App.jsx                          # Router setup
│   ├── main.jsx
│   ├── index.css                        # Tailwind + custom scrollbar + fonts
│   ├── hooks/
│   │   └── useFetchAPI.js               # Axios wrapper hook
│   ├── components/
│   │   ├── Header.jsx                   # Top nav bar + mobile search
│   │   ├── common/
│   │   │   ├── Inputs.jsx               # Reusable key/value row editor
│   │   │   └── CodeBox.jsx              # Code textarea with line numbers
│   │   └── modifiedurl/
│   │       ├── Params.jsx
│   │       ├── Headers.jsx
│   │       ├── Body.jsx
│   │       └── Auth.jsx                 # Auth panel (Bearer/Basic/API Key)
│   └── pages/
│       ├── login/Login.jsx              # Login page
│       ├── NotFound.jsx                 # 404 page
│       └── dashboard/
│           ├── Dashboard.jsx            # Layout with sidebar
│           ├── Sidebar.jsx              # Collections + history
│           └── Workspace.jsx            # Main request/response UI
├── public/
│   └── favicon.svg
├── index.html
├── package.json
└── vite.config.js
```

## 🧰 Stack

- **React 19** + **React Router v7**
- **Vite 8** 
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Axios** for HTTP requests
- **react-icons** (Heroicons)
