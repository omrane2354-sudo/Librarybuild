# LibraryBuild (BookStack) — VIT Vellore Central Library System

A digitized library catalogue, real-time availability tracker, and borrowing management backend (with an interactive web client) built for **VIT Vellore's Central Library**.

Students can search textbooks by title, author, ISBN, or course code (e.g., `CSE2003`) before CAT exams, check live shelf availability, borrow books, and track their current borrowings and history. Library staff can manage the catalogue and oversee all active and past borrowings.

---

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database & ORM**: SQLite (`dev.db`) with Prisma ORM & Prisma Migrations (easily swappable to PostgreSQL by updating `DATABASE_URL` and `provider`)
- **Authentication & Validation**: JWT (`jsonwebtoken`), `bcryptjs`, `zod`
- **API Documentation**: OpenAPI 3.0 / Swagger UI (`swagger-ui-express`)
- **Testing**: Jest + Supertest
- **Frontend (Optional UI)**: React, Vite, Tailwind CSS, Framer Motion, Lucide Icons

---

## Project Structure

```text
librarybuild/
├── README.md
├── DESIGN.md
├── AI_USE.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── swagger.js
│   │   ├── middleware/auth.js
│   │   └── routes/
│   │       ├── auth.routes.js
│   │       ├── books.routes.js
│   │       └── borrowings.routes.js
│   └── tests/bookstack.test.js
└── frontend/
    └── ...
```

---

## Environment Variables (`backend/.env`)

Copy `backend/.env.example` to `backend/.env`:

| Variable | Description | Default |
|---|---|---|
| `PORT` | Backend server port | `5000` |
| `DATABASE_URL` | Prisma database connection string | `"file:./dev.db"` |
| `JWT_SECRET` | Secret key used to sign JWTs | — |
| `BORROW_DAYS` | Loan duration in days | `14` |
| `MAX_ACTIVE_BORROWS` | Max concurrent active books per student | `3` |

---

## Setup & Run Locally

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```
- **API Base URL**: `http://localhost:5000`
- **Swagger UI Docs**: `http://localhost:5000/api-docs`
- **Health Check**: `http://localhost:5000/api/health`

### 2. Run Automated Tests
```bash
cd backend
npm test
```
*(Note: Tests reset the local `dev.db` before running. Re-run `npm run prisma:seed` afterward to restore sample data.)*

### 3. Frontend (Optional)
```bash
cd frontend
npm install
npm run dev
```
- **Website**: `http://localhost:5173`

### Seeded Demo Accounts
- **Student**: `om2026@vitstudent.ac.in` / `password123`
- **Staff**: `librarian@vit.ac.in` / `password123`