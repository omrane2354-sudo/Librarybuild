# System Design & Architecture — LibraryBuild (BookStack)

## 1. Problem & Requirements
During peak academic periods (such as CAT-1, CAT-2, and FAT exams), thousands of VIT students look for high-demand textbooks simultaneously. Manual tracking leads to outdated availability info, wasted trips to the Central Library, and race conditions when multiple students request the last copy.

### Core Capabilities
- **Students**: Browse/search the catalogue by title, author, ISBN, department, or course code (`CSE2003`, `MAT1011`), check live copy counts and shelf locations, borrow available books, return books, and view active + historical borrowings.
- **Library Staff**: Role-protected endpoints to add, update, and remove books (with safeguards against deleting books that have active loans) and oversee all library borrowings.

---

## 2. Architecture
The backend follows a **layered Express REST architecture**:
1. **Routing Layer (`src/routes/`)**: Handles HTTP request parsing, Zod schema validation, and response formatting.
2. **Auth & RBAC Middleware (`src/middleware/auth.js`)**: Verifies Bearer JWTs (`authenticate`) and enforces staff-only access (`requireStaff`).
3. **Data & Transaction Layer (Prisma ORM)**: Manages relational integrity and atomic transactions against SQLite (`dev.db`).
4. **Documentation (`src/swagger.js`)**: Serves an interactive OpenAPI 3.0 specification at `/api-docs`.

---

## 3. Database Schema

Three core models in `prisma/schema.prisma`:

- **`User`**: `id`, `name`, `email` (unique), `regNumber` (unique, optional), `passwordHash`, `role` (`STUDENT` | `STAFF`), `department`, `createdAt`.
- **`Book`**: `id`, `title`, `author`, `isbn` (unique), `department`, `courseCode`, `shelfLocation`, `totalCopies`, `availableCopies`, `createdAt`, `updatedAt`.
- **`Borrowing`**: `id`, `userId` (FK → `User`), `bookId` (FK → `Book`), `borrowedAt`, `dueDate`, `returnedAt`, `status` (`BORROWED` | `RETURNED`).
  - Composite indexes on `(userId, status)` and `(bookId, status)` keep student history lookups and active-loan checks fast.

---

## 4. API Structure

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | Public | Service health check |
| `POST` | `/api/auth/register` | Public | Register a student or staff account |
| `POST` | `/api/auth/login` | Public | Authenticate and receive JWT |
| `GET` | `/api/books` | Public | Search & filter catalogue (`search`, `department`, `availableOnly`) |
| `GET` | `/api/books/:id` | Public | Get single book details & availability |
| `POST` | `/api/books` | Staff | Add a new book to the catalogue |
| `PATCH` | `/api/books/:id` | Staff | Update book details or copy count |
| `DELETE` | `/api/books/:id` | Staff | Remove a book (blocked if active borrowings exist) |
| `POST` | `/api/borrowings/borrow/:bookId` | Authenticated | Borrow a book atomically |
| `POST` | `/api/borrowings/return/:borrowingId` | Owner / Staff | Return a borrowed book |
| `GET` | `/api/borrowings/my` | Authenticated | View current borrowings & history |
| `GET` | `/api/borrowings/all` | Staff | Oversee all library borrowings |

---

## 5. Key Decisions & Edge-Case Handling

1. **Preventing Race Conditions During Exam Rush**:
   Borrowing uses `prisma.$transaction` with a conditional atomic update (`where: { id: bookId, availableCopies: { gt: 0 } }`). If two students click "Borrow" on the last copy at the exact same millisecond, only one transaction succeeds; the second receives `409 Conflict`.
2. **Fairness & Anti-Hoarding Rules**:
   - Maximum of `MAX_ACTIVE_BORROWS` (default `3`) active books per student.
   - A student cannot borrow two active copies of the same book simultaneously (`409 Conflict`).
3. **Copy-Count Integrity on Staff Edits**:
   When staff update `totalCopies` via `PATCH /api/books/:id`, the API verifies `totalCopies >= currentlyBorrowedCount` and recalculates `availableCopies` automatically.
4. **Safe Book Deletion**:
   `DELETE /api/books/:id` rejects deletion (`400 Bad Request`) if any copy is currently `BORROWED`.
5. **Why SQLite + Prisma?**
   SQLite allows zero-config local evaluation while Prisma's schema and migrations make switching to PostgreSQL in production a one-line provider change.

---

## 6. Automated Test Coverage (`tests/bookstack.test.js`)
Using Jest and Supertest, the test suite verifies:
- Role-based access control (Staff can add books; Students receive `403 Forbidden`).
- Borrowing an available book decrements `availableCopies` and creates a `BORROWED` record.
- Borrowing an out-of-stock book fails with `409 Conflict`.
- Returning a book marks the record `RETURNED` and increments `availableCopies`.