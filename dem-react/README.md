# dem-react

The Kenz DEM frontend: React + Refine + Ant Design, served by the `dem` app at `/dem`
(login at `/dem/login`). Same stack and rules as `jms/sbm-react`.

## Commands

| Command                    | What it does                                                                                                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `yarn install`             | Install packages (versions are pinned)                                                                                                                                                     |
| `DEM_SITE=<site> yarn dev` | Dev server at http://localhost:8081/dem/, API proxied to the local bench (`DEM_BENCH_URL`, default `http://127.0.0.1:8000`). Log in on the bench site first. Never point it at a live site |
| `yarn build`               | Type check, then build `dem.js` and `dem.css` into `../dem/public/app`                                                                                                                     |
| `yarn lint`                | ESLint, including the 200-line limit per file                                                                                                                                              |
| `yarn test`                | Vitest (unit tests)                                                                                                                                                                        |
| `yarn format`              | Prettier (tabs, width 4, print width 99)                                                                                                                                                   |

## Rules

- **200 lines per file** (`max-lines` in `eslint.config.js`). Split a file before it grows.
- **Tokens only.** Colours, sizes and spaces live in `src/theme/tokens.ts` (navy and teal
  from the Kenz logo; status colours separate). Components read them through the Ant Design
  theme (`antdTheme.ts`) or `tokens`; CSS reads them as `--dem-*` variables (`cssVars.ts`).
- API calls only through `src/lib/frappe.ts` and the Refine providers. A page never calls
  `fetch` itself.
- Dates are shown as DD/MM/YYYY (`src/lib/format.ts`).

## Layout

```
src/theme       tokens, Ant Design theme, CSS variables, motion.css
src/lib         frappe client, boot data, login steps, format, status, redirect, roles
src/providers   Refine auth and data providers
src/layout      sider, header, logo
src/components  small shared pieces (StatusPill, StackedBar)
src/features    auth (login, OTP, forgot password), dashboard, hierarchy, masters
src/config      menu resources
```

## How it starts

1. `dem/www/dem.html` sets `window.boot` (user, roles) and `window.csrf_token`, then loads
   `dem.js` (route rule `/dem/<path>` in `hooks.py`). Guests get the page too, so the login
   screen can load.
2. On the dev server `src/lib/boot.ts` fetches the same data from `dem.api.get_boot`.
3. Login uses Frappe's own `/api/method/login`, with the second step (code) when two-factor
   is on. After login the page is reloaded so the server hands out a fresh session.
4. Server side: `dem/api/` (one module per area, each under 200 lines).

## Access

DEM has no roles of its own. A user may use it with any of the roles Oasis staff already have
(`dem/roles.py`): **System Manager, Admin, Accounts Manager** (managers: add, edit, delete) or
**Accounts User, Task Staff** (add and edit). The server sends `has_access` / `can_manage` in the
boot data and the doctype permissions follow the same lists. Daily expiry alerts go to **Admin**
and **Accounts Manager** users (site config `dem_alerts_to_staff: 0` keeps them off the staff),
and on a mail of its own to the record's client (DEM Client email; `dem_alerts_to_clients: 0`
turns that off). The same people get a mail when a record is renewed.

## Pages

Dashboard, Hierarchy, and one list + add/edit/delete drawer per DocType (Clients, Companies,
Entities, Documents, Employees, Vehicles, Document types, Professions). The DocType pages are
config-driven: each is a `MasterDef` in `src/features/masters/defs/` (columns, search fields,
form fields); `MasterListPage` and `MasterFormDrawer` render any of them. A record opens by link:
`/dem/employees?edit=<name>`, `/dem/documents?new=1` (the bell and the hierarchy use this).

## Adding a page

A DocType page: add a `MasterDef` in `features/masters/defs/` and list it in `masters.ts` (menu
and route follow). Any other page: an entry in `src/config/resources.tsx`, a route in
`src/AppRoutes.tsx`, and the page under `src/features/<name>/` calling `dem.api.*` with `useCustom`.
