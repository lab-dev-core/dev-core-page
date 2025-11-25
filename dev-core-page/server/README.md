Local server instructions

This project includes a small Express backend that handles POST /api/send-email
and forwards email data to Resend. It is intended for local development.

1) Copy `.env.example` to `.env` and paste your Resend API key:

```env
RESEND_API_KEY=re_sua_chave_aqui
PORT=3000
```

2) Install deps and run both server + vite dev server:

```bash
npm install
npm run dev:all
```

3) The Vite dev server proxies `/api` -> `http://localhost:3000`, so your client
   can continue to fetch('/api/send-email').

4) To test without the frontend you can POST JSON to `http://localhost:3000/api/send-email`.

Note: Keep your API key private. For production, prefer serverless functions or
deploy the Express backend behind a secure environment.
