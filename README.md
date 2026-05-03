# runForAlzheimer

A multi-package web application for an Alzheimer support event platform.

This repository contains three separate apps:

- `backend` — GraphQL API server with user registration, login, OTP verification, admin authentication, and PostgreSQL persistence.
- `frontend` — User-facing React + Vite application for registration, login, profile, and merch store experience.
- `admin-frontend` — Admin React + Vite dashboard with protected routes, QR scanning, and admin analytics.

---

## Repository structure

- `backend/`
  - `src/` — TypeScript GraphQL server code
  - `entity/` — TypeORM entities for `User`, `TempUser`, and `Admin`
  - `resolvers/` — GraphQL query and mutation resolvers
  - `utils/` — helper functions for auth and OTP email delivery
  - `data-source.ts` — PostgreSQL connection settings

- `frontend/`
  - `src/` — React pages, components, Apollo queries/mutations, and app router
  - `graphql/` — user authentication and profile GraphQL operations

- `admin-frontend/`
  - `src/` — admin React app, protected routing, and QR scan interface
  - `graphql/` — admin login, dashboard, and logout GraphQL operations

---

## Prerequisites

- Node.js (recommended v18+)
- npm
- PostgreSQL
- A Gmail account for OTP email delivery (used by the backend)

---

## Setup

### 1. Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with the following values:

```env
JWT_SECRET=your_jwt_secret
ADMIN_JWT_SECRET=your_admin_jwt_secret
ADMIN_EMAIL=admin
ADMIN_PASSWORD=admin123
EMAIL_USER=your.email@gmail.com
EMAIL_PASS=your_gmail_app_password
```

> The backend currently uses the database settings defined in `backend/src/data-source.ts`. Update that file if your PostgreSQL connection differs.

### 2. Frontend

```bash
cd frontend
npm install
```

### 3. Admin frontend

```bash
cd admin-frontend
npm install
```

---

## Running the apps

### Start backend server

```bash
cd backend
npm start
```

The backend runs on `http://localhost:3000` and exposes the GraphQL API at `http://localhost:3000/graphql`.

### Start user frontend

```bash
cd frontend
npm run dev
```

### Start admin frontend

```bash
cd admin-frontend
npm run dev
```

---

## Default access notes

- User frontend port: `5173`
- Admin frontend port: `5174`
- Backend port: `3000`
- Admin credentials default to `admin / admin123` when no admin record exists and env values are unchanged.

---

## Important configuration details

- `backend/src/data-source.ts` currently contains default PostgreSQL credentials and database name. Change these values before running in a new environment.
- The backend uses Gmail SMTP via `nodemailer` to send OTP emails. If you use Gmail, you may need an App Password or allow SMTP access.
- The backend sets HTTP-only cookies for user and admin authentication tokens.

---

## Notes

- The user-facing frontend uses Apollo Client to call backend GraphQL mutations and queries.
- The admin frontend uses local storage to track whether the admin is authenticated and relies on backend GraphQL token cookies for protected admin operations.
- If you want to build production files, use `npm run build` in the desired subproject.
