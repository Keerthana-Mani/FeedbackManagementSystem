# AI Based Feedback Management System

This repository contains a feedback management system with a React frontend and an Express + MySQL backend.

## Project structure

- `client/` — React + Vite frontend
- `server/` — Express + MySQL backend using Sequelize

## Running locally

1. Start the backend:
   - `cd server`
   - `npm install`
   - Create the database in MySQL: `CREATE DATABASE feedback_management;`
   - Copy `.env.example` to `.env` and set your MySQL credentials
   - `npm run dev`

2. Start the frontend:
   - `cd client`
   - `npm install`
   - `npm run dev`

3. Open the app in the browser:
   - Frontend: `http://localhost:5174/`
   - Backend: `http://localhost:5000/`

The backend creates its tables when it starts. Existing MongoDB data is not migrated automatically; export and import it separately if you need to preserve it.

## Seeded sample accounts

- Coordinator: `coordinator@feedback.com` / `Password123`
- Placement Cell: `placement@feedback.com` / `Password123`
- Student: `student@feedback.com` / `Password123`

## API endpoints

- `POST /api/auth/register` — create a new user
- `POST /api/auth/login` — authenticate a user
- `GET /api/companies` — list companies
- `POST /api/companies` — create a company
- `GET /api/feedback` — list feedback
- `POST /api/feedback` — submit feedback
