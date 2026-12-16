require("dotenv").config();

const path = require("node:path");
const fs = require("node:fs");
const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const { DatabaseSync } = require("node:sqlite");
const createChatHandler = require("./chat-handler");

const app = express();
const port = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";
const sessionSecret = process.env.SESSION_SECRET;
const dataDir = path.join(__dirname, "data");

if (!sessionSecret || sessionSecret.length < 32) {
  console.error("Set SESSION_SECRET to a random value at least 32 characters long.");
  process.exit(1);
}

fs.mkdirSync(dataDir, { recursive: true });
const db = new DatabaseSync(path.join(dataDir, "hhh-store.sqlite"));
db.exec(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL COLLATE NOCASE UNIQUE,
    contact_number TEXT NOT NULL,
    country TEXT NOT NULL,
    account_type TEXT NOT NULL CHECK (account_type IN ('Buyer', 'Supplier')),
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS sessions (
    sid TEXT PRIMARY KEY,
    sess TEXT NOT NULL,
    expire INTEGER NOT NULL
  );`);

class SQLiteSessionStore extends session.Store {
  constructor(database) {
    super();
    this.database = database;
  }

  get(sid, callback) {
    try {
      const row = this.database.prepare("SELECT sess, expire FROM sessions WHERE sid = ?").get(sid);
      if (!row) return callback(null, null);
      if (row.expire <= Date.now()) {
        this.destroy(sid, destroyError => callback(destroyError, null));
        return;
      }
      callback(null, JSON.parse(row.sess));
    } catch (error) {
      callback(error);
    }
  }

  set(sid, sess, callback = () => {}) {
    const maxAge = sess.cookie && sess.cookie.maxAge ? sess.cookie.maxAge : 7 * 24 * 60 * 60 * 1000;
    const expire = sess.cookie && sess.cookie.expires ? new Date(sess.cookie.expires).getTime() : Date.now() + maxAge;
    try {
      this.database.prepare(`INSERT INTO sessions (sid, sess, expire) VALUES (?, ?, ?)
        ON CONFLICT(sid) DO UPDATE SET sess = excluded.sess, expire = excluded.expire`)
        .run(sid, JSON.stringify(sess), expire);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  destroy(sid, callback = () => {}) {
    try {
      this.database.prepare("DELETE FROM sessions WHERE sid = ?").run(sid);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  touch(sid, sess, callback = () => {}) {
    this.set(sid, sess, callback);
  }
}

app.disable("x-powered-by");
if (isProduction) app.set("trust proxy", 1);
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https://images.unsplash.com"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'"],
      frameSrc: ["'self'", "https://www.google.com"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      frameAncestors: ["'none'"]
    }
  }
}));
app.use(express.json({ limit: "20kb" }));
app.use(session({
  name: "hhh.sid",
  secret: sessionSecret,
  store: new SQLiteSessionStore(db),
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  }
}));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many attempts. Please wait a little and try again." }
});
const allowedCountries = ["Pakistan", "China", "Turkey", "UAE", "Bangladesh", "India"];

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function publicUser(user) {
  return {
    id: user.id,
    firstName: user.first_name,
    lastName: user.last_name,
    email: user.email,
    contactNumber: user.contact_number,
    country: user.country,
    accountType: user.account_type
  };
}

function findUserByEmail(email) {
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
}

function insertUser(user) {
  const result = db.prepare(`INSERT INTO users (first_name, last_name, email, contact_number, country, account_type, password_hash)
    VALUES (?, ?, ?, ?, ?, ?, ?)`).run(
    user.firstName, user.lastName, user.email, user.contactNumber,
    user.country, user.accountType, user.passwordHash
  );
  return { id: Number(result.lastInsertRowid), ...user };
}

function establishSession(req, user) {
  return new Promise((resolve, reject) => {
    req.session.regenerate(error => {
      if (error) return reject(error);
      req.session.userId = user.id;
      resolve();
    });
  });
}

app.post("/api/register", authLimiter, async (req, res, next) => {
  try {
    const body = req.body || {};
    const firstName = cleanText(body.firstName, 80);
    const lastName = cleanText(body.lastName, 80);
    const email = cleanText(body.email, 254).toLowerCase();
    const contactNumber = cleanText(body.contactNumber, 30);
    const country = cleanText(body.country, 60);
    const accountType = cleanText(body.accountType, 20);
    const password = typeof body.password === "string" ? body.password : "";

    if (!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !contactNumber || !allowedCountries.includes(country) || !["Buyer", "Supplier"].includes(accountType)) {
      return res.status(400).json({ error: "Please check all your account details and try again." });
    }
    if (password.length < 8 || password.length > 128) {
      return res.status(400).json({ error: "Password must be between 8 and 128 characters." });
    }
    if (await findUserByEmail(email)) {
      return res.status(409).json({ error: "An account with that email already exists. Sign in instead." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    let user;
    try {
      user = insertUser({ firstName, lastName, email, contactNumber, country, accountType, passwordHash });
    } catch (error) {
      if (error.code === "ERR_SQLITE_CONSTRAINT_UNIQUE") {
        return res.status(409).json({ error: "An account with that email already exists. Sign in instead." });
      }
      throw error;
    }

    await establishSession(req, user);
    res.status(201).json({ user: publicUser({ ...user, first_name: firstName, last_name: lastName, contact_number: contactNumber, account_type: accountType }) });
  } catch (error) {
    next(error);
  }
});

app.post("/api/login", authLimiter, async (req, res, next) => {
  try {
    const body = req.body || {};
    const email = cleanText(body.email, 254).toLowerCase();
    const password = typeof body.password === "string" ? body.password : "";
    if (!email || !password) return res.status(400).json({ error: "Enter your email and password." });

    const user = await findUserByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: "Email or password is incorrect." });
    }
    await establishSession(req, user);
    res.json({ user: publicUser(user) });
  } catch (error) {
    next(error);
  }
});

app.get("/api/me", async (req, res, next) => {
  if (!req.session.userId) return res.status(401).json({ error: "Not signed in." });
  try {
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.session.userId);
    if (!user) return res.status(401).json({ error: "Not signed in." });
    res.json({ user: publicUser(user) });
  } catch (error) {
    next(error);
  }
});

app.post("/api/logout", (req, res, next) => {
  req.session.destroy(error => {
    if (error) return next(error);
    res.clearCookie("hhh.sid", { httpOnly: true, secure: isProduction, sameSite: "lax" });
    res.status(204).end();
  });
});

app.post("/api/chat", createChatHandler());

app.get(["/", "/products", "/suppliers", "/sourcing", "/about", "/help", "/contact"], (req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.get("/index.html", (req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.get("/style.css", (req, res) => res.sendFile(path.join(__dirname, "style.css")));
app.get("/script.js", (req, res) => res.sendFile(path.join(__dirname, "script.js")));
app.get("/logo.jpeg", (req, res) => res.sendFile(path.join(__dirname, "logo.jpeg")));

app.use((error, req, res, next) => {
  console.error(error);
  if (res.headersSent) return next(error);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});

app.listen(port, () => console.log(`HHH Store is running at http://localhost:${port}`));
