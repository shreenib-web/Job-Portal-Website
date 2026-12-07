# JobHub – Job Portal Website

JobHub is a front-end-only job portal built with plain **HTML, CSS and JavaScript**. Everything — users, jobs, applications — is stored in the browser's `localStorage`, so there is no backend, database, build step or install.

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
- Navigation changes based on login state and role
- Home page stats (total jobs, registered users)
- Responsive layout (breakpoints at 768px and 480px)
- Sample jobs and a sample employer account are seeded automatically on first load

---

## 📁 Project Structure

```
Job-Portal-Website/
├── index.html        # Home page – hero, stats, feature cards
├── jobs.html         # Job listings with search + filters
├── job-detail.html   # Single job view + "Apply Now" (?id=<jobId>)
├── login.html        # Login form
├── register.html     # Registration form (Job Seeker / Employer)
├── post-job.html     # Job posting form (employers only)
├── profile.html      # Seeker: applied jobs | Employer: posted jobs
├── styles.css        # All styling (CSS variables in :root)
└── app.js            # Shared logic: nav state, logout, stats, sample data
```

Each page includes `app.js` for shared behaviour, plus its own inline `<script>` for page-specific logic.

---

## 🚀 Getting Started

No installation needed.

**Option 1 – open directly**

Double-click `index.html` (or open it in any modern browser).

**Option 2 – run a local server (recommended)**

```bash
# Python
python -m http.server 8000

# or Node.js
npx serve .
```

Then visit `http://localhost:8000`.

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

## 💾 Data Model (localStorage)

| Key           | Contents                                  |
|---------------|-------------------------------------------|
| `jobs`        | Array of job objects                      |
| `users`       | Array of registered users                 |
| `currentUser` | The logged-in user (removed on logout)    |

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

**User**
```js
{
  id, name, email, password,
  accountType,     // "job_seeker" | "employer"
  profile: {},
  appliedJobs: []  // job ids
}
```

**Reset all data:** open DevTools (F12) → Console → `localStorage.clear()` → refresh.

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
- **Sample data:** edit `initializeSampleData()` and `initializeSampleUser()` in `app.js`, then clear localStorage.

---

## ⚠️ Limitations & Known Issues

**Security (demo only)**
- Passwords are stored in **plain text** in localStorage.
- Authentication and role checks happen entirely in the browser and can be bypassed via DevTools.
- Job data is inserted with `innerHTML` without escaping, so HTML/script typed into a job post will be rendered (XSS risk).

**Functional**
- **First visit shows 0 jobs / empty list:** sample data is seeded on `DOMContentLoaded`, which runs *after* the home stats and the `jobs.html` list are rendered. Refreshing the page fixes it.
- "Applied on" in the seeker profile shows the job's **posted** date, not the application date.
- **Edit Profile** is a placeholder ("coming soon").
- Employers cannot edit jobs or see who applied — only delete.
- Data lives only in the current browser; different browsers/devices don't share data.

---

## 🛣️ Roadmap

- [ ] Fix sample-data seeding order (seed before rendering)
- [ ] Store and show the real application date
- [ ] Edit profile & edit job
- [ ] Show applicants to employers
- [ ] Escape user input before rendering
- [ ] Saved / bookmarked jobs
- [ ] Resume upload
- [ ] Real backend + database with hashed passwords

---

## 🛠️ Tech Stack

- HTML5
- CSS3 (Flexbox, Grid, CSS variables, media queries)
- Vanilla JavaScript (ES6+)
- Web Storage API (`localStorage`)

## 📄 License

Open source for learning and personal use.
