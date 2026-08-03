const basicAuth = require('express-basic-auth');

const authMiddleware = basicAuth({
  users: { 'admin': 'password123' },
  challenge: true,
  realm: 'Admin Section'
});

module.exports = authMiddleware;
