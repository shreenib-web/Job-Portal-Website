# JobHub – Job Portal Website

JobHub is a job portal built with plain **HTML, CSS and JavaScript** on the front end and a **Node.js + Express + MongoDB** backend for authentication.

- **Login and registration** go through the backend. Passwords are hashed with bcrypt, and a successful login returns a JWT.
- **Jobs and applications** are still stored in the browser's `localStorage`.

> This is a learning / demo project. It is not meant for production use (see [Limitations](#-limitations--known-issues)).

---

## ✨ Features

### Job seekers
- Browse all job listings
- Live search by job title or description
- Filter by **category**, **experience level** and **job type**
- View full job details (description, requirements, benefits)
- Apply to a job with one click (duplicate applications are blocked)
- Profile page listing the jobs you have applied to

### Employers
- Post new jobs (only visible/allowed for employer accounts)
- Profile page listing the jobs you have posted
- Delete your posted jobs

### General
- Register / login / logout with two account types: **Job Seeker** and **Employer**
- Secure authentication backend: hashed passwords, JWT tokens and rate-limited login
- Sessions are checked on every page load; an expired or invalid token logs the user out
- Navigation changes based on login state and role
- Home page stats (total jobs, registered users)
- Responsive layout (breakpoints at 768px and 480px)
- Sample jobs are seeded on first load; the sample employer account is created with `npm run seed`

---

## 📁 Project Structure

```
Job-Portal-Website/
├── index.html        # Home page – hero, stats, feature cards
├── jobs.html         # Job listings with search + filters
├── job-detail.html   # Single job view + "Apply Now" (?id=<jobId>)
├── login.html        # Login form (calls the backend)
├── register.html     # Registration form (calls the backend)
├── post-job.html     # Job posting form (employers only)
├── profile.html      # Seeker: applied jobs | Employer: posted jobs
├── styles.css        # All styling (CSS variables in :root)
├── app.js            # Shared logic: API helper, session, nav state, stats, sample jobs
└── server/           # Express + MongoDB auth API (see server/README.md)
    └── src/
        ├── server.js         # entry: load env, connect DB, listen
        ├── app.js            # express app, routes, serves the HTML pages
        ├── config/db.js      # MongoDB connection
        ├── models/User.js    # user schema + password hashing
        ├── controllers/      # register, login, me
        ├── routes/           # /api/auth routes + rate limiting
        ├── middleware/       # JWT check, error handler
        └── utils/            # JWT helper, seed script
```

Each page includes `app.js` for shared behaviour, plus its own inline `<script>` for page-specific logic.

---

## 🚀 Getting Started

### Requirements
- [Node.js](https://nodejs.org/) 20 or newer
- A MongoDB database: either [MongoDB Community](https://www.mongodb.com/try/download/community) installed locally, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### Run it

```bash
cd server
npm install
cp .env.example .env      # set MONGO_URI and JWT_SECRET
npm run seed              # creates the demo employer account
npm run dev
```

Then open **http://localhost:5050**. The server also serves the HTML pages, so nothing else needs to run.

> Opening the HTML files directly (`file://...`) will **not** work for login. Use `http://localhost:5050`, or VS Code Live Server on port 5500 (already allowed in `CLIENT_URL`).

### Environment variables (`server/.env`)

| Variable | Example | Purpose |
|---|---|---|
| `PORT` | `5050` | Port the server listens on |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/jobhub` | MongoDB connection string |
| `JWT_SECRET` | a long random string | Signs login tokens |
| `JWT_EXPIRES_IN` | `7d` | How long a login stays valid |
| `CLIENT_URL` | `http://localhost:5500` | Extra origins allowed to call the API (CORS) |

If you change `PORT`, also update `API_SERVER` at the top of `app.js`.

### Demo account

| Role     | Email               | Password   |
|----------|---------------------|------------|
| Employer | `admin@company.com` | `admin123` |

To try the job-seeker flow, register a new account and choose **Job Seeker**.

---

## 📖 Usage

### As a job seeker
1. **Register** → choose *Job Seeker* → **Login**
2. Open **Browse Jobs**, search or filter, click **View Details**
3. Click **Apply Now**
4. Open **Profile** to see your applications

### As an employer
1. Login with the demo employer account (or register as *Employer*)
2. Click **Post Job** and fill in the form
   - *Requirements* and *Benefits* are **comma-separated** lists
3. Open **Profile** to see or delete your posted jobs

### Available filter values
| Filter     | Values                                    |
|------------|-------------------------------------------|
| Category   | IT, Finance, Healthcare, Sales, HR        |
| Level      | Entry, Mid, Senior                        |
| Job type   | Full-Time, Part-Time, Contract, Remote    |

---

## 🔐 Auth API

| Method | Route | Body / Header | Response |
|---|---|---|---|
| POST | `/api/auth/register` | `name, email, password, accountType` (`job_seeker` / `employer`) | `201 { token, user }` |
| POST | `/api/auth/login` | `email, password` | `200 { token, user }` |
| GET | `/api/auth/me` | `Authorization: Bearer <token>` | `200 { user }` |
| GET | `/api/health` | – | `200 { status: "ok" }` |

Errors return `{ "success": false, "message": "..." }` with status `400` (validation), `401` (wrong credentials or bad token), `409` (email already registered) or `429` (too many attempts).

**Security measures**
- Passwords are hashed with **bcrypt** and never returned by the API.
- Login and register are **rate-limited** to 20 attempts per IP every 15 minutes.
- The same error is returned for an unknown email and a wrong password, so the API doesn't reveal which emails are registered.
- Only top-level `.html`, `.css` and `.js` files are served, so `server/` and `.env` can never be downloaded.
- Plain-text passwords left in `localStorage` by older versions are removed automatically.

---

## 💾 Data Model

### MongoDB – `users` collection
```js
{
  _id,
  name, email,       // email is unique and stored in lowercase
  password,          // bcrypt hash, never sent to the browser
  accountType,       // "job_seeker" | "employer"
  profile: { description },
  createdAt, updatedAt
}
```

### localStorage

| Key           | Contents                                                  |
|---------------|-----------------------------------------------------------|
| `jobs`        | Array of job objects                                      |
| `users`       | Local copy of logged-in users (no passwords), holds `appliedJobs` |
| `currentUser` | The logged-in user (removed on logout)                    |
| `token`       | JWT from the backend (removed on logout)                  |

**Job**
```js
{
  id, title, company, location, salary,
  category,        // "IT" | "Finance" | "Healthcare" | "Sales" | "HR"
  type,            // "Full-Time" | "Part-Time" | "Contract" | "Remote"
  level,           // "Entry" | "Mid" | "Senior"
  description,
  requirements: [], benefits: [],
  postedBy,        // user id of the employer
  postedDate
}
```

**Reset local data:** open DevTools (F12) → Console → `localStorage.clear()` → refresh. User accounts live in MongoDB and are not affected.

---

## 🎨 Customization

- **Colors / theme:** edit the CSS variables at the top of `styles.css`
  ```css
  :root {
      --primary-color: #2563eb;
      --secondary-color: #7c3aed;
      --dark-color: #1f2937;
      /* ... */
  }
  ```
- **New category / job type / level:** add the `<option>` in both `jobs.html` (filter) and `post-job.html` (form).
- **Sample jobs:** edit `initializeSampleData()` in `app.js`, then clear localStorage.
- **Sample employer account:** edit `SAMPLE_EMPLOYER` in `server/src/utils/seed.js`, then run `npm run seed`.

---

## ⚠️ Limitations & Known Issues

**Security (demo only)**
- Only login/registration is checked by the server. Job posting, applying and deleting still happen in the browser, so those role checks can be bypassed via DevTools.
- Job data is inserted with `innerHTML` without escaping, so HTML/script typed into a job post will be rendered (XSS risk).

**Functional**
- **First visit shows 0 jobs / empty list:** sample data is seeded on `DOMContentLoaded`, which runs *after* the home stats and the `jobs.html` list are rendered. Refreshing the page fixes it.
- "Applied on" in the seeker profile shows the job's **posted** date, not the application date.
- **Edit Profile** is a placeholder ("coming soon").
- Employers cannot edit jobs or see who applied — only delete.
- Jobs and applications live only in the current browser; different browsers/devices don't share them.
- The home page "Registered Users" count comes from `localStorage`, not from the database.
- The 6 sample jobs belong to an old local user id, so they don't appear under the demo employer's **Posted Jobs**.

---

## 🛣️ Roadmap

- [x] Backend for login/registration with hashed passwords (Express + MongoDB + JWT)
- [ ] Move jobs and applications to the backend
- [ ] Fix sample-data seeding order (seed before rendering)
- [ ] Store and show the real application date
- [ ] Edit profile & edit job
- [ ] Show applicants to employers
- [ ] Escape user input before rendering
- [ ] Saved / bookmarked jobs
- [ ] Resume upload

---

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3 (Flexbox, Grid, CSS variables, media queries)
- Vanilla JavaScript (ES6+, Fetch API)
- Web Storage API (`localStorage`)

**Backend**
- Node.js + Express 5
- MongoDB + Mongoose
- bcryptjs (password hashing), jsonwebtoken (JWT), express-rate-limit

## 📄 License

Open source for learning and personal use.
