const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10);

  await prisma.user.upsert({
    where: { email: 'librarian@vit.ac.in' },
    update: {},
    create: {
      name: 'Central Librarian',
      email: 'librarian@vit.ac.in',
      regNumber: 'STAFF001',
      passwordHash,
      role: 'STAFF',
      department: 'Central Library'
    }
  });

    await prisma.user.upsert({
    where: { email: 'om2026@vitstudent.ac.in' },
    update: {},
    create: {
      name: 'om2026',
      email: 'om2026@vitstudent.ac.in',
      regNumber: '24BCE2026',
      passwordHash,
      role: 'STUDENT',
      department: 'CSE'
    }
  });

  const books = [
    {
      title: 'Introduction to Algorithms (CLRS)',
      author: 'Thomas H. Cormen',
      isbn: '978-0262046305',
      department: 'CSE',
      courseCode: 'CSE2003',
      shelfLocation: 'Floor 2 - Rack A1',
      totalCopies: 5,
      availableCopies: 5
    },
    {
      title: 'Operating System Concepts',
      author: 'Abraham Silberschatz',
      isbn: '978-1119800361',
      department: 'CSE',
      courseCode: 'CSE2005',
      shelfLocation: 'Floor 2 - Rack A3',
      totalCopies: 4,
      availableCopies: 2
    },
    {
      title: 'Higher Engineering Mathematics',
      author: 'B.S. Grewal',
      isbn: '978-8193328491',
      department: 'MATHEMATICS',
      courseCode: 'MAT1011',
      shelfLocation: 'Floor 1 - Rack M2',
      totalCopies: 8,
      availableCopies: 1
    },
    {
      title: 'Microelectronic Circuits',
      author: 'Adel S. Sedra & Kenneth C. Smith',
      isbn: '978-0190853464',
      department: 'ECE',
      courseCode: 'ECE1002',
      shelfLocation: 'Floor 3 - Rack E4',
      totalCopies: 3,
      availableCopies: 0
    },
    {
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      isbn: '978-1449373320',
      department: 'CSE',
      courseCode: 'CSE3002',
      shelfLocation: 'Floor 2 - Rack B1',
      totalCopies: 3,
      availableCopies: 3
    }
  ];

  for (const book of books) {
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {},
      create: book
    });
  }

  console.log('Seeded VIT LibraryBuild database successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });