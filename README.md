# TaskFlow

**Full-stack task-management prototype**

A web application exploring an authenticated task-management workflow, with separate frontend and backend services.

## Technology

React · Vite · Express · Node.js · MongoDB · Mongoose · JWT authentication

## Repository structure

- `frontend/` — React/Vite web app
- `backend/` — Express API, authentication, task routes and models

## Local setup

Use a local development database and a recent Node.js LTS release. Copy the example environment files to untracked `.env` files and configure the database URI, a unique JWT signing secret and the frontend API address for your test environment.

Start the backend:

```bash
cd backend
npm ci
npm run dev
```

In another terminal:

```bash
cd frontend
npm ci
npm run dev
```

The backend provides an `/api/health` endpoint. Use dummy users and tasks only; production security and deployment are outside the scope of the prototype.
