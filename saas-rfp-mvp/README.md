# saas-rfp-mvp

Minimal full-stack MVP skeleton for an AI-powered SaaS that generates business documents (RFP responses).

## Features
- User signup/login (JWT)
- Upload docx/pdf/txt -> parsed server-side
- OpenAI integration stub to generate structured draft (JSON)
- DOCX + PDF generation from structured draft
- Uploads to AWS S3 (stubbed; requires AWS creds)
- Frontend React app (Signup/Login/Upload + download links)
- Local dev with docker-compose (Postgres + backend)

## Quick local run (development)
1. Start Postgres and backend:
   ```bash
   cd backend
   npm install
   # create .env based on .env.example
   npx prisma migrate dev --name init
   npm run dev
   ```
2. In another terminal, start frontend:
   ```bash
   cd frontend
   npm install
   npm start
   ```

## What to fill in
- `backend/.env` values (DATABASE_URL, JWT_SECRET, OPENAI_API_KEY, AWS_*)
- Create S3 bucket or set S3_BUCKET to a test bucket.

This repo is a skeleton for rapid extension. See comments in files for where to expand.
