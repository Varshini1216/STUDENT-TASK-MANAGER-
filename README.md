# Student Task & Assignment Management System

## Introduction
A MERN web app where students track assignments and deadlines.

## Problem statement
Students juggle deadlines across subjects and can miss them. This app keeps them in one private list, sorted by deadline, with overdue work highlighted.

## Features
- Registration and login (bcrypt hashing, JWT)
- Add, edit, delete and complete assignments with deadlines
- Dashboard: total, pending and completed counts
- Search by title or subject, filter by status
- Responsive UI with loading and error states

## Technology stack
React 18, Vite, CSS, Node.js 20+, Express 5, MongoDB, Mongoose

## Folder structure
```
backend/
  config/db.js         database connection
  models/              User, Assignment schemas
  controllers/         business logic
  routes/              URL to controller mapping
  middleware/          auth check, error handling
  server.js            app setup and startup
frontend/src/
  pages/               AuthPage, Dashboard
  components/          StatCard, AssignmentForm, AssignmentCard
  api.js               one fetch helper for all requests
  App.jsx              session handling
```

## Architecture
React -> REST (JSON) -> Express route -> auth middleware -> controller -> Mongoose -> MongoDB

- **Authentication:** passwords are hashed with bcrypt (cost 12). Login returns a JWT valid for 1 day, sent as `Authorization: Bearer <token>`.
- **Authorization:** every assignment query includes the logged-in user's id, so users cannot read or change each other's data.
- **Security:** Helmet headers, CORS restricted to one origin, rate limiting on auth, input type checks, field whitelisting, escaped search text.
- **Errors:** Express 5 forwards async errors to one central handler.
- **UI state:** the Dashboard holds the data and reloads it after each change. Search is debounced by 300 ms.

## MongoDB configuration
Create a free cluster on MongoDB Atlas, add a database user, allow your IP under Network Access, and copy the connection string (include a database name such as `/student_tasks`) into `MONGO_URI`.

## Installation and running
Terminal 1:
```
cd backend
npm install
cp .env.example .env    # then edit .env
npm run dev
```
Terminal 2:
```
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. `CLIENT_URL` must match the frontend's address. Generate a secret with:
`node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

## API documentation
| Method | Endpoint | Body / query | Success |
|---|---|---|---|
| GET | /api/health | | 200 |
| POST | /api/auth/register | name, email, password (8+) | 201 token, user |
| POST | /api/auth/login | email, password | 200 token, user |
| GET | /api/assignments | ?search=&status=all, pending or completed | 200 items, stats |
| POST | /api/assignments | title, subject, dueDate, description | 201 |
| PUT | /api/assignments/:id | any of the above, completed | 200 |
| DELETE | /api/assignments/:id | | 204 |

Assignment routes need the token. Errors return `{ "message": "..." }` with status 400, 401, 404, 409, 429 or 500.

## Testing (manual)
1. Register, log out, log in. Try a wrong password and a duplicate email.
2. Add, edit, complete and delete an assignment; check the counts.
3. Set a past deadline and confirm it shows as overdue.
4. Test search and each status filter.
5. Register a second user and confirm the first user's data is hidden.
6. Stop the backend and confirm an error message appears.
7. Check the layout on a phone.

## Deployment
1. **Database:** MongoDB Atlas. Allow your host's outbound IP addresses.
2. **Backend (Render web service):** root directory `backend`, build `npm install`, start `npm start`, set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
3. **Frontend (Vercel or Netlify):** root directory `frontend`, build `npm run build`, output `dist`, set `VITE_API_URL` to the backend URL.
4. Set `CLIENT_URL` to the exact frontend URL (no trailing slash) and redeploy the backend.

## Known limitations
- No automated tests
- The token is kept in localStorage, which is exposed if the site has an XSS flaw; httpOnly cookies are safer
- No password reset or email verification
- No pagination or deadline reminders

## Pre-submission checklist
- [ ] Both apps install and start without errors
- [ ] `npm run build` succeeds in frontend
- [ ] All manual tests pass
- [ ] No `.env` file or real secret is in the repository
- [ ] Repository is public and README displays correctly
- [ ] You can explain the request flow and authentication
