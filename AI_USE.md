# AI Use Disclosure

AI assistance was used during the development of **LibraryBuild (BookStack)** in the following areas:

1. **Architecture & Schema Brainstorming**:
   - Used AI to review the relational data model (`User`, `Book`, `Borrowing`) and design atomic Prisma transactions (`$transaction`) to prevent race conditions during concurrent borrowing.
2. **Backend Scaffolding & Documentation**:
   - Used AI to scaffold Express route handlers (`auth`, `books`, `borrowings`), Zod validation schemas, JWT middleware, and the OpenAPI 3.0 specification in `src/swagger.js`.
3. **Automated Testing**:
   - Used AI to draft Supertest integration tests in `tests/bookstack.test.js` covering role-based access control, stock decrement/increment, and out-of-stock (`409`) edge cases.
4. **Frontend UI & Animations**:
   - Used AI to build the optional React + Tailwind CSS + Framer Motion interface (`BookBackground.jsx`, `ScrollProgress.jsx`, and scroll-reveal catalogue cards).
5. **Debugging & Setup**:
   - Used AI to troubleshoot local environment issues (dependency versions in `package.json`, Prisma client generation, and Vite JSX configuration).

All generated code was reviewed, assembled, tested locally (`npm test` passing 4/4 tests, Swagger UI verified, and end-to-end frontend-to-backend flows checked).