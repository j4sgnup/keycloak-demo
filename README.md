# Keycloak Demo

A React app demonstrating Keycloak integration — login, role-based access control, JWT claim inspection, and proper logout.

Built as a reference implementation for teams migrating from custom SSO to Keycloak as an IdP.

---

## Stack

- Keycloak 24 (Docker)
- React 18 + Vite
- `keycloak-js` official adapter
- React Router v6

---

## Prerequisites

- Docker Desktop
- Node.js 18+

---

## Setup

### 1. Start Keycloak

```bash
docker compose up -d
```

Wait ~30 seconds for Keycloak to start, then open http://localhost:8080

### 2. Configure Keycloak (first run only)

Log in to the admin console with `admin` / `admin`.

**Create a Realm**
- Top-left dropdown → Create Realm
- Name: `demo-realm`

**Create a Client**
- Clients → Create client
- Client ID: `demo-app`
- Client type: OpenID Connect
- Valid redirect URIs: `http://localhost:5173/*`
- Valid post logout redirect URIs: `http://localhost:5173/*`
- Web origins: `http://localhost:5173`

**Create Realm Roles**
- Realm roles → Create role: `dashboard-user`
- Realm roles → Create role: `basic-user`

**Create Users**

User 1 — `alice` (has dashboard access)
- Users → Create user → username: `alice`
- Credentials tab → Set password (turn off Temporary)
- Role Mappings tab → Assign `dashboard-user`

User 2 — `bob` (basic access only)
- Users → Create user → username: `bob`
- Credentials tab → Set password (turn off Temporary)
- Role Mappings tab → Assign `basic-user`

**Export the realm (optional but recommended)**
- Realm Settings → Action → Export
- Enable "Export clients" and "Export groups and roles"
- Save as `keycloak/realm-export.json`
- On next `docker compose up`, Keycloak will auto-import it

### 3. Start the React app

```bash
cd react-app
npm install
npm run dev
```

Open http://localhost:5173

---

## Demo Script

| Step | Action | Shows |
|------|--------|-------|
| 1 | Open app | Redirects to Keycloak login — Keycloak owns the login UI |
| 2 | Login as `bob` | Home shows decoded JWT claims and `basic-user` role badge |
| 3 | Navigate to Dashboard | Access denied — role check visible in UI |
| 4 | Navigate to Request Access | Accessible — open to all authenticated users |
| 5 | Logout | Keycloak session killed — redirects back to login |
| 6 | Login as `alice` | Dashboard now accessible |

---

## Key concepts demonstrated

- **OIDC Authorization Code Flow** — Keycloak handles auth, app receives tokens
- **JWT claim inspection** — roles, sub, expiry visible on Home page
- **Realm role-based access** — `hasRealmRole()` gates the Dashboard route
- **Proper logout** — `keycloak.logout()` kills the Keycloak session, not just local state
- **Keycloak-js initialised outside React tree** — avoids StrictMode double-invoke issues
