# Netflix-Style Auth App (React + Tailwind + Express + MySQL)

This project implements:
- React frontend (JavaScript) with Netflix-style Login and Create Account pages
- Tailwind CSS UI
- Express backend using MVC pattern
- MySQL (Aiven) connection
- bcrypt password hashing
- JWT auth via HTTP-only cookies
- Redirect to `https://kodflix-flax.vercel.app/` after successful login

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` and copy from `.env.example`.

3. Initialize database table:
```bash
npm run init:db
```

4. Run app:
```bash
npm run dev
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:4000`

## API Endpoints

- `POST /api/auth/register`
  - body: `{ name, email, password, confirmPassword }`
- `POST /api/auth/login`
  - body: `{ email, password }`
  - returns success and sets JWT cookie `token`
- `POST /api/auth/logout`
  - clears auth cookie
- `GET /api/health`

## Notes

- Passwords are hashed with bcrypt before storage.
- JWT token is sent as an HTTP-only cookie.
- CORS is configured for credentialed requests from the frontend.
