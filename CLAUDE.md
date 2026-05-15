# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A reference implementation demonstrating Keycloak (OIDC) integration with React: Authorization Code Flow, JWT inspection, and role-based route protection. Keycloak runs in Docker; the frontend is a Vite + React 18 app.

## Commands

**Start Keycloak (wait ~30s for startup):**
```bash
docker compose up -d
```

**React dev server:**
```bash
cd react-app
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to react-app/dist
npm run preview    # preview production build locally
```

**Stop Keycloak:**
```bash
docker compose down
```

No test runner or linter is configured — validation is manual via browser.

## Architecture

### Authentication Flow

`main.jsx` calls `keycloak.init({ onLoad: 'login-required' })` **before** mounting React. This is intentional — the Keycloak adapter must initialize before the React tree exists. `React.StrictMode` is omitted to prevent double-initialization. `checkLoginIframe: false` is set to avoid iframe CORS issues in dev.

### RBAC Mechanism

`ProtectedRoute.jsx` wraps routes and calls `keycloak.hasRealmRole(requiredRole)`. Roles are decoded directly from the JWT (`keycloak.tokenParsed.realm_access.roles`) — no network round-trip. The Dashboard route requires the `dashboard-user` realm role.

### Component Responsibilities

| File | Role |
|------|------|
| `src/keycloak.js` | Singleton Keycloak adapter; hardcoded to `http://localhost:8080`, realm `demo-realm`, client `demo-app` |
| `src/main.jsx` | Keycloak init + React mount point |
| `src/App.jsx` | Route definitions (wraps protected routes with `<ProtectedRoute>`) |
| `src/components/Nav.jsx` | Header nav + logout (`keycloak.logout({ redirectUri: window.location.origin })`) |
| `src/components/ProtectedRoute.jsx` | Role gate; shows access-denied UI if role missing |
| `src/components/TokenViewer.jsx` | Renders decoded `keycloak.tokenParsed` claims as a table |
| `src/pages/Home.jsx` | Landing page; shows role badges from token |
| `src/pages/Dashboard.jsx` | `dashboard-user`-only content |
| `src/pages/RequestAccess.jsx` | Form for all authenticated users; UI varies by role |

### Keycloak Configuration (Manual Setup Required)

The app expects this Keycloak setup (not auto-provisioned unless `keycloak/realm-export.json` exists):

- **Realm:** `demo-realm`
- **Client:** `demo-app` — OpenID Connect, public, redirect URIs `http://localhost:5173/*`, web origins `http://localhost:5173`
- **Realm roles:** `dashboard-user`, `basic-user`
- **Test users:** `alice` (assigned `dashboard-user`), `bob` (assigned `basic-user`)

To persist and auto-import configuration: export the realm via Keycloak Admin Console → Realm Settings → Action → Export, save as `keycloak/realm-export.json`. The `docker-compose.yml` mounts `./keycloak` into the container and passes `--import-realm` on startup.
