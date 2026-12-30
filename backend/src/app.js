const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const { PrismaClient } = require('@prisma/client');
const swaggerSpec = require('./swagger');

const authRoutes = require('./routes/auth.routes');
const booksRoutes = require('./routes/books.routes');
const borrowingsRoutes = require('./routes/borrowings.routes');

function createApp(prismaClient) {
  const app = express();
  app.locals.prisma = prismaClient || new PrismaClient();

  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'LibraryBuild VIT Library API' });
  });

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.use('/api/auth', authRoutes);
  app.use('/api/books', booksRoutes);
  app.use('/api/borrowings', borrowingsRoutes);

  return app;
}

module.exports = { createApp };