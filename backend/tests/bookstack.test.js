const request = require('supertest');
const { PrismaClient } = require('@prisma/client');
const { createApp } = require('../src/app');

const prisma = new PrismaClient();
const app = createApp(prisma);

let staffToken;
let studentToken;
let createdBookId;
let borrowingId;

beforeAll(async () => {
  await prisma.borrowing.deleteMany();
  await prisma.book.deleteMany();
  await prisma.user.deleteMany();

  const staffRes = await request(app).post('/api/auth/register').send({
    name: 'Test Librarian',
    email: 'staff.test@vit.ac.in',
    password: 'password123',
    role: 'STAFF'
  });
  staffToken = staffRes.body.token;

  const studentRes = await request(app).post('/api/auth/register').send({
    name: 'Test Student',
    email: 'student.test@vitstudent.ac.in',
    regNumber: '24BCE9999',
    password: 'password123',
    role: 'STUDENT'
  });
  studentToken = studentRes.body.token;
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe('LibraryBuild API Core Flows & Edge Cases', () => {
  test('Staff can add a book; Student cannot', async () => {
    const failRes = await request(app)
      .post('/api/books')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        title: 'Unauthorized Book',
        author: 'Nobody',
        isbn: '000-000',
        department: 'CSE',
        shelfLocation: 'R1',
        totalCopies: 1
      });
    expect(failRes.statusCode).toBe(403);

    const res = await request(app)
      .post('/api/books')
      .set('Authorization', `Bearer ${staffToken}`)
      .send({
        title: 'Computer Networks',
        author: 'Andrew S. Tanenbaum',
        isbn: '978-0132126953',
        department: 'CSE',
        courseCode: 'CSE3001',
        shelfLocation: 'Floor 2 - Rack C2',
        totalCopies: 1
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.availableCopies).toBe(1);
    createdBookId = res.body.id;
  });

  test('Student can borrow an available book and availability decrements', async () => {
    const res = await request(app)
      .post(`/api/borrowings/borrow/${createdBookId}`)
      .set('Authorization', `Bearer ${studentToken}`);

    expect(res.statusCode).toBe(201);
    expect(res.body.status).toBe('BORROWED');
    borrowingId = res.body.id;

    const bookRes = await request(app).get(`/api/books/${createdBookId}`);
    expect(bookRes.body.availableCopies).toBe(0);
  });

  test('Borrowing an out-of-stock book fails with 409', async () => {
    const res = await request(app)
      .post(`/api/borrowings/borrow/${createdBookId}`)
      .set('Authorization', `Bearer ${studentToken}`);
    expect(res.statusCode).toBe(409);
  });

  test('Student can return the book and availability increments', async () => {
    const res = await request(app)
      .post(`/api/borrowings/return/${borrowingId}`)
      .set('Authorization', `Bearer ${studentToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('RETURNED');

    const bookRes = await request(app).get(`/api/books/${createdBookId}`);
    expect(bookRes.body.availableCopies).toBe(1);
  });
});