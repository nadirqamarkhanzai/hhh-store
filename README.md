# HHH Store

HHH Store is a Node.js website with a SQLite-backed account API.

## Run locally

Install Node.js 22.5 or newer, then open PowerShell in this folder and run:

```powershell
npm install
Copy-Item .env.example .env
```

Edit `.env` and replace `SESSION_SECRET` with a random value of at least 32 characters. You can generate one with:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Start the website and API:

```powershell
npm run dev
```

Open <http://localhost:3000>. Account records and sessions are stored in the ignored `data` folder using Node's built-in SQLite support. Keep that folder persistent and backed up when deploying.

## AI chat assistant

The site includes an AI assistant powered by Groq's OpenAI-compatible chat completions API. Add a replacement Groq API key as `GROQ_API_KEY` in `.env` for local use. The key stays on the server and must never be added to browser code or committed to Git.

For Vercel, add `GROQ_API_KEY` under **Project Settings → Environment Variables**, then redeploy. The chat is served by `api/chat.js`; it accepts up to 12 recent messages, limits each message to 2,000 characters, and applies a best-effort per-instance request limit. For stronger abuse protection on a public site, configure a shared rate limit at the edge or with a hosted store.

## Deploy

Deploy this project to a host that runs Node.js applications. Set `NODE_ENV=production` and `SESSION_SECRET` in the host's environment settings, use HTTPS, and configure persistent storage for the `data` folder. A static-only host cannot run this backend. Do not upload `.env` or publish the database files.

The API supports registration (`POST /api/register`), sign-in (`POST /api/login`), current-account lookup (`GET /api/me`), sign-out (`POST /api/logout`), and chat (`POST /api/chat`). Passwords are hashed with bcrypt and never sent back to the browser. Email verification and password reset emails still need an email provider before the site should be used for public account onboarding.
