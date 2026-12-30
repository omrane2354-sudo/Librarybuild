const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'LibraryBuild — VIT Central Library API',
    version: '1.0.0',
    description: 'Digitized library catalogue, availability tracking, and borrowing management for VIT Vellore.'
  },
  servers: [{ url: 'http://localhost:5000' }],
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
    }
  },
  paths: {
    '/api/health': {
      get: { summary: 'Health check', responses: { 200: { description: 'API is healthy' } } }
    },
    '/api/auth/register': {
      post: { summary: 'Register student or staff', responses: { 201: { description: 'Created' } } }
    },
    '/api/auth/login': {
      post: { summary: 'Login and get JWT', responses: { 200: { description: 'Authenticated' } } }
    },
    '/api/books': {
      get: { summary: 'Search and filter library catalogue', responses: { 200: { description: 'List of books' } } },
      post: { summary: 'Add a book (Staff)', security: [{ bearerAuth: [] }], responses: { 201: { description: 'Created' } } }
    },
    '/api/borrowings/borrow/{bookId}': {
      post: { summary: 'Borrow a book', security: [{ bearerAuth: [] }], responses: { 201: { description: 'Borrowed' } } }
    },
    '/api/borrowings/return/{borrowingId}': {
      post: { summary: 'Return a borrowed book', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Returned' } } }
    },
    '/api/borrowings/my': {
      get: { summary: 'View my current borrowings and history', security: [{ bearerAuth: [] }], responses: { 200: { description: 'History' } } }
    },
    '/api/borrowings/all': {
      get: { summary: 'View all borrowings (Staff)', security: [{ bearerAuth: [] }], responses: { 200: { description: 'All records' } } }
    }
  }
};

module.exports = swaggerSpec;