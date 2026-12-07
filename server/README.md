# JobHub Auth API (Express + MongoDB)

Backend for **login and registration**. Passwords are hashed with bcrypt, and logins return a JWT.
Jobs and applications are still stored in the browser's `localStorage` for now.

## Setup

```bash
cd server
npm install
cp .env.example .env      # then set MONGO_URI and JWT_SECRET
npm run seed              # creates the sample employer account
npm run dev               # http://localhost:5050
```

Then open **http://localhost:5050** in the browser. The server also serves the HTML pages, so login works without any extra setup.

For **MongoDB**, either install MongoDB Community locally or create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) and paste its connection string into `MONGO_URI`.

Sample employer login: `admin@company.com` / `admin123`

> Opening the HTML files directly (`file://...`) will not work for login. Use `http://localhost:5050`, or VS Code Live Server on port 5500 (already allowed in `CLIENT_URL`).

| Script | What it does |
|---|---|
| `npm run dev` | Start with auto-restart on file changes |
| `npm start` | Start for production |
| `npm run seed` | Create the sample employer if it doesn't exist |

## API

| Method | Route | Body | Response |
|---|---|---|---|
| POST | `/api/auth/register` | `name, email, password, accountType` (`job_seeker` / `employer`) | `201 { token, user }` |
| POST | `/api/auth/login` | `email, password` | `200 { token, user }` |
| GET | `/api/auth/me` | Header `Authorization: Bearer <token>` | `200 { user }` |
| GET | `/api/health` | – | `200 { status: "ok" }` |

Errors use the shape `{ "success": false, "message": "..." }` with status `400` (validation), `401` (wrong credentials or bad token), `409` (email already registered) or `429` (too many attempts).

## Security
- Passwords are hashed with bcrypt and never returned by the API.
- Login and register are rate-limited to 20 attempts per IP every 15 minutes.
- Login returns the same error for an unknown email and a wrong password, so it doesn't reveal which emails are registered.
- Only top-level `.html`, `.css` and `.js` files are served, so `server/` and `.env` can never be downloaded.

## Structure

```
server/src/
├── server.js             # entry: load env, connect DB, listen
├── app.js                # express app, routes, serves the HTML pages
├── config/db.js          # mongoose connection
├── models/User.js        # user schema + password hashing
├── controllers/authController.js
├── routes/authRoutes.js  # + rate limiting
├── middleware/           # protect (JWT check), error handler
└── utils/                # ApiError, JWT helper, seed script
```
