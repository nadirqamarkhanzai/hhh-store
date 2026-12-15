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

## Deploy

Deploy this project to a host that runs Node.js applications. Set `NODE_ENV=production` and `SESSION_SECRET` in the host's environment settings, use HTTPS, and configure persistent storage for the `data` folder. A static-only host cannot run this backend. Do not upload `.env` or publish the database files.

The API currently supports registration (`POST /api/register`), sign-in (`POST /api/login`), current-account lookup (`GET /api/me`), and sign-out (`POST /api/logout`). Passwords are hashed with bcrypt and never sent back to the browser. Email verification and password reset emails still need an email provider before the site should be used for public account onboarding.
