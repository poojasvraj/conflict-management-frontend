# Conflict-Resolved Data Update System — Frontend

A React + Vite frontend for the FSD-47 Conflict-Resolved Data Update System assignment.

## What is implemented

- Registration and JWT login.
- Authenticated routes and role-aware navigation (`USER`, `ADMIN`).
- Shared record listing, create, view, and edit.
- Optimistic concurrency: every edit sends the version read by the user as `expectedVersion`.
- HTTP `409 Conflict` is shown as a conflict; the UI does **not** silently overwrite the newer record.
- Admin views for all records and conflict history, including conflict detail.
- Axios bearer-token interceptor.
- Responsive layout, loading/error/empty states.
- Unit tests for conflict handling and record normalization.

## Backend contract used

The frontend is configured for the Spring Boot API discussed for this project:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a USER |
| POST | `/api/auth/login` | Login; expected response includes `token`, `tokenType`, `username`, `role` |
| GET | `/api/records` | List shared records |
| POST | `/api/records` | Create a record |
| GET | `/api/records/{id}` | Get one record |
| PUT | `/api/records/{id}` | Update using `expectedVersion` |
| DELETE | `/api/records/{id}` | Delete (shown to ADMIN; backend remains authoritative) |
| GET | `/api/admin/records` | Admin record listing |
| GET | `/api/admin/conflicts` | Admin conflict history |
| GET | `/api/admin/conflicts/{id}` | Admin conflict detail |

The update request body is:

```json
{
  "title": "Updated title",
  "description": "Updated description",
  "status": "OPEN",
  "expectedVersion": 2
}
```

The frontend treats HTTP 409 as a stale-version conflict. The backend must persist conflict details and reject stale updates; frontend code cannot replace that backend guarantee.

## Important integration check

The frontend cannot infer an unseen backend DTO. Before final submission, compare the registration fields, record fields, and response JSON with your actual Spring Boot DTOs/controllers. If your backend uses a different property name (for example `name` instead of `title`, or `id` instead of `_id`), update `src/utils/recordUtils.js` and the service payload in `src/services/recordService.js`. The login response fields above are based on the `AuthResponse` discussed for this project.

The public registration form creates a `USER` only. Do not allow a public user to choose `ADMIN`; create/administer admin accounts through a trusted backend process.

## Requirements

- Node.js 20.19+ or 22.12+ recommended for current Vite.
- npm.

## Run locally

1. Open this folder in VS Code.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and set the actual Spring Boot URL:

   ```env
   VITE_API_BASE_URL=http://localhost:8082
   ```

4. Start the Spring Boot backend and its database.
5. Start the frontend:

   ```bash
   npm run dev
   ```

6. Open the URL printed by Vite (usually `http://localhost:5173`).

## Verify before committing

```bash
npm test
npm run build
npm run lint
```

`npm run build` verifies the production bundle. `npm test` runs the included unit tests. End-to-end API behaviour still needs to be checked against the running Spring Boot backend and database.

## Suggested meaningful Git commits

Run these from this frontend folder:

```bash
git init
git add .
git commit -m "chore: initialize React frontend with Vite"
git add src/services src/context
git commit -m "feat: add JWT authentication and API client"
git add src/pages src/components
git commit -m "feat: implement record management and admin views"
git add src/test README.md
git commit -m "test: add conflict handling tests and setup documentation"
```

If this frontend belongs in an existing Git repository, do not run `git init`; use that repository's existing history. Commit history should reflect work actually performed—do not create misleading or backdated commits.
