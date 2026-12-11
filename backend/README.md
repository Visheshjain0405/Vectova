# Vectova Backend

Express API server for handling contact form submissions via [Resend](https://resend.com).

## Setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `.env` with your `RESEND_API_KEY` and `CONTACT_TO_EMAIL`, then run:

```bash
npm run dev
```

The server listens on `http://localhost:8000` by default:
- `GET /api/health` — health check
- `POST /api/contact` — validates `{ name, email, service, message }` and sends an email via Resend
