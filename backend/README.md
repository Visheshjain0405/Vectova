# Vectova Backend

Express API server for handling contact form submissions via Hostinger SMTP (`nodemailer`).

## Setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `.env` with your Hostinger email password (`SMTP_PASS`), then run:

```bash
npm run dev
```

The server listens on `http://localhost:8000` by default:
- `GET /api/health` — health check
- `POST /api/contact` — validates `{ name, email, service, message }`, sends a notification to `contact@vectova.in`, and sends a thank-you email to the submitter.
