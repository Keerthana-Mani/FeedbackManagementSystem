# AI Based Feedback Management System

This repository contains a feedback management system with a React frontend and an Express + MySQL backend.

## Project structure

- `client/` — React + Vite frontend
- `server/` — Express + MySQL backend using Sequelize

## Requirements

- Node.js and npm
- MySQL Server 8.x running locally on port `3306` (MySQL Workbench is optional)

## Running locally

1. Start the MySQL Server service.
2. Connect to MySQL using Workbench or MySQL Shell and create the application database:
   ```sql
   CREATE DATABASE IF NOT EXISTS feedback_management;
   ```
3. From the repository root, create the backend environment file:
   ```powershell
   Copy-Item .\server\.env.example .\server\.env
   ```
   Edit `server/.env` and set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` for your MySQL instance. Keep the password private; `.env` files are ignored by Git.
4. In a terminal, install dependencies and start the backend:
   ```powershell
   cd server
   npm install
   npm run dev
   ```
   The backend connects to MySQL, creates any missing tables with Sequelize, and seeds sample data.
5. In a second terminal, install dependencies and start the frontend:
   ```powershell
   cd client
   npm install
   npm run dev
   ```
6. Open the app at `http://localhost:5174/`. The backend runs at `http://localhost:5000/`.

If startup reports `Access denied` with `using password: NO`, check that `DB_PASSWORD` is set in `server/.env`, then restart the backend. Existing MongoDB data is not migrated automatically; export and import it separately if you need to preserve it.

## Seeded sample accounts

- Coordinator: `coordinator@feedback.com` / `Password123`
- Placement Cell: `placement@feedback.com` / `Password123`
- Student: `student@feedback.com` / `Password123`

## API endpoints

- `POST /api/auth/register` — create a new user
- `POST /api/auth/login` — authenticate a user
- `GET /api/companies` — list companies
- `POST /api/companies` — create a company
- `PUT /api/companies/:id` — update a company
- `DELETE /api/companies/:id` — delete a company
- `GET /api/feedback` — list feedback
- `POST /api/feedback` — submit feedback
- `PUT /api/feedback/:id` — update feedback
