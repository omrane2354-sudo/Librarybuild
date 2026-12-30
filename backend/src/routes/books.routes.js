const express = require('express');
const { z } = require('zod');
const { authenticate, requireStaff } = require('../middleware/auth');

const router = express.Router();

const bookSchema = z.object({
  title: z.string().min(2),
  author: z.string().min(2),
  isbn: z.string().min(5),
  department: z.string().min(2),
  courseCode: z.string().optional(),
  shelfLocation: z.string().min(2),
  totalCopies: z.number().int().min(1)
});

router.get('/', async (req, res) => {
  const { prisma } = req.app.locals;
  const { search, department, availableOnly } = req.query;

  const where = {};
  if (department && department !== 'ALL') {
    where.department = String(department);
  }
  if (availableOnly === 'true') {
    where.availableCopies = { gt: 0 };
  }
  if (search) {
    const q = String(search);
    where.OR = [
      { title: { contains: q } },
      { author: { contains: q } },
      { courseCode: { contains: q } },
      { isbn: { contains: q } }
    ];
  }

  const books = await prisma.book.findMany({
    where,
    orderBy: { title: 'asc' }
  });

  res.json({ count: books.length, books });
});

router.get('/:id', async (req, res) => {
  const { prisma } = req.app.locals;
  const book = await prisma.book.findUnique({ where: { id: Number(req.params.id) } });
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

router.post('/', authenticate, requireStaff, async (req, res) => {
  const parsed = bookSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { prisma } = req.app.locals;
  const data = parsed.data;

  try {
    const book = await prisma.book.create({
      data: {
        ...data,
        availableCopies: data.totalCopies
      }
    });
    res.status(201).json(book);
  } catch {
    res.status(409).json({ error: 'Book with this ISBN already exists' });
  }
});

router.patch('/:id', authenticate, requireStaff, async (req, res) => {
  const { prisma } = req.app.locals;
  const id = Number(req.params.id);
  const existing = await prisma.book.findUnique({ where: { id } });
  if (!existing) return res.status(404).json({ error: 'Book not found' });

  const { title, author, department, courseCode, shelfLocation, totalCopies } = req.body;
  let availableCopies = existing.availableCopies;

  if (typeof totalCopies === 'number') {
    const borrowedCount = existing.totalCopies - existing.availableCopies;
    if (totalCopies < borrowedCount) {
      return res.status(400).json({ error: 'totalCopies cannot be less than currently borrowed copies' });
    }
    availableCopies = totalCopies - borrowedCount;
  }

  const updated = await prisma.book.update({
    where: { id },
    data: {
      title: title ?? existing.title,
      author: author ?? existing.author,
      department: department ?? existing.department,
      courseCode: courseCode ?? existing.courseCode,
      shelfLocation: shelfLocation ?? existing.shelfLocation,
      totalCopies: totalCopies ?? existing.totalCopies,
      availableCopies
    }
  });

  res.json(updated);
});

router.delete('/:id', authenticate, requireStaff, async (req, res) => {
  const { prisma } = req.app.locals;
  const id = Number(req.params.id);

  const active = await prisma.borrowing.count({
    where: { bookId: id, status: 'BORROWED' }
  });
  if (active > 0) {
    return res.status(400).json({ error: 'Cannot delete book with active borrowings' });
  }

  await prisma.borrowing.deleteMany({ where: { bookId: id } });
  await prisma.book.delete({ where: { id } });
  res.json({ message: 'Book removed from catalogue' });
});

module.exports = router;