const express = require('express');
const { authenticate, requireStaff } = require('../middleware/auth');

const router = express.Router();

const BORROW_DAYS = Number(process.env.BORROW_DAYS || 14);
const MAX_ACTIVE_BORROWS = Number(process.env.MAX_ACTIVE_BORROWS || 3);

router.post('/borrow/:bookId', authenticate, async (req, res) => {
  const { prisma } = req.app.locals;
  const userId = req.user.id;
  const bookId = Number(req.params.bookId);

  try {
    const result = await prisma.$transaction(async (tx) => {
      const book = await tx.book.findUnique({ where: { id: bookId } });
      if (!book) throw { status: 404, message: 'Book not found' };
      if (book.availableCopies <= 0) {
        throw { status: 409, message: 'No copies currently available' };
      }

      const activeCount = await tx.borrowing.count({
        where: { userId, status: 'BORROWED' }
      });
      if (activeCount >= MAX_ACTIVE_BORROWS) {
        throw { status: 400, message: `Borrow limit reached (max ${MAX_ACTIVE_BORROWS} books)` };
      }

      const alreadyBorrowed = await tx.borrowing.findFirst({
        where: { userId, bookId, status: 'BORROWED' }
      });
      if (alreadyBorrowed) {
        throw { status: 409, message: 'You already have an active copy of this book' };
      }

      const updated = await tx.book.updateMany({
        where: { id: bookId, availableCopies: { gt: 0 } },
        data: { availableCopies: { decrement: 1 } }
      });
      if (updated.count === 0) {
        throw { status: 409, message: 'Copy was just borrowed by another student' };
      }

      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + BORROW_DAYS);

      return tx.borrowing.create({
        data: { userId, bookId, dueDate, status: 'BORROWED' },
        include: { book: true }
      });
    });

    res.status(201).json(result);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Borrow failed' });
  }
});

router.post('/return/:borrowingId', authenticate, async (req, res) => {
  const { prisma } = req.app.locals;
  const borrowingId = Number(req.params.borrowingId);

  try {
    const updated = await prisma.$transaction(async (tx) => {
      const record = await tx.borrowing.findUnique({ where: { id: borrowingId } });
      if (!record) throw { status: 404, message: 'Borrowing record not found' };

      if (req.user.role !== 'STAFF' && record.userId !== req.user.id) {
        throw { status: 403, message: 'Not authorized to return this borrowing' };
      }
      if (record.status === 'RETURNED') {
        throw { status: 400, message: 'Book already returned' };
      }

      const returned = await tx.borrowing.update({
        where: { id: borrowingId },
        data: { status: 'RETURNED', returnedAt: new Date() },
        include: { book: true }
      });

      await tx.book.update({
        where: { id: record.bookId },
        data: { availableCopies: { increment: 1 } }
      });

      return returned;
    });

    res.json(updated);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Return failed' });
  }
});

router.get('/my', authenticate, async (req, res) => {
  const { prisma } = req.app.locals;
  const { status } = req.query;

  const where = { userId: req.user.id };
  if (status) where.status = String(status);

  const borrowings = await prisma.borrowing.findMany({
    where,
    include: { book: true },
    orderBy: { borrowedAt: 'desc' }
  });

  res.json({ count: borrowings.length, borrowings });
});

router.get('/all', authenticate, requireStaff, async (req, res) => {
  const { prisma } = req.app.locals;
  const { status } = req.query;

  const where = {};
  if (status) where.status = String(status);

  const borrowings = await prisma.borrowing.findMany({
    where,
    include: {
      book: true,
      user: { select: { id: true, name: true, email: true, regNumber: true, department: true } }
    },
    orderBy: { borrowedAt: 'desc' }
  });

  res.json({ count: borrowings.length, borrowings });
});

module.exports = router;