
import 'dotenv/config';

import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import jwt from 'jsonwebtoken';

import app from '../src/app.js';
import { prisma } from '../src/lib/prisma.js';

// Test accounts
let member;
let librarian;
let limitMember;

// Test books
let availableBook;
let limitAttemptBook;
let limitBooks = [];

// Authentication tokens
let memberToken;
let librarianToken;
let limitMemberToken;

// Keep track of the records created by this test
let createdBookIds = [];
let createdMemberIds = [];

// Prepare test data before running the tests
before(async () => {
  const uniqueId = Date.now();

  // Create a normal member
  member = await prisma.member.create({
    data: {
      name: 'Supertest Member',
      email: `supertest-member-${uniqueId}@example.com`,
      passwordHash: 'test-password-hash'
    }
  });

  // Create a librarian
  librarian = await prisma.member.create({
    data: {
      name: 'Supertest Librarian',
      email: `supertest-librarian-${uniqueId}@example.com`,
      passwordHash: 'test-password-hash',
      role: 'LIBRARIAN'
    }
  });

  // Create a member who already has three active loans
  limitMember = await prisma.member.create({
    data: {
      name: 'Supertest Limit Member',
      email: `supertest-limit-${uniqueId}@example.com`,
      passwordHash: 'test-password-hash'
    }
  });

  createdMemberIds = [
    member.id,
    librarian.id,
    limitMember.id
  ];

  // Create a book for the successful borrowing test
  availableBook = await prisma.book.create({
    data: {
      title: 'Supertest Available Book',
      author: 'Test Author',
      year: 2026,
      category: 'Testing',
      stock: 1
    }
  });

  createdBookIds.push(availableBook.id);

  // Create a separate book for the loan-limit test
limitAttemptBook = await prisma.book.create({
  data: {
    title: 'Supertest Loan Limit Attempt',
    author: 'Test Author',
    year: 2026,
    category: 'Testing',
    stock: 1
  }
});

createdBookIds.push(limitAttemptBook.id);

  // Create three books for the loan-limit test
  for (let i = 1; i <= 3; i++) {
    const book = await prisma.book.create({
      data: {
        title: `Supertest Limit Book ${i}`,
        author: 'Test Author',
        year: 2026,
        category: 'Testing',
        stock: 1
      }
    });

    limitBooks.push(book);
    createdBookIds.push(book.id);
  }

  // Give the limit member three active loans
  await prisma.loan.createMany({
    data: limitBooks.map((book) => ({
      bookId: book.id,
      memberId: limitMember.id
    }))
  });

  // Generate authentication tokens
  memberToken = jwt.sign(
    { id: member.id, role: member.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  librarianToken = jwt.sign(
    { id: librarian.id, role: librarian.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  limitMemberToken = jwt.sign(
    { id: limitMember.id, role: limitMember.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
});


// TEST 1: Successful borrowing - 201 Created
test('should borrow a book successfully (201)', async () => {
  const response = await request(app)
    .post(`/api/books/${availableBook.id}/borrow`)
    .set('Authorization', `Bearer ${memberToken}`);

  assert.equal(response.status, 201);
  assert.equal(response.body.message, 'Book borrowed successfully');
  assert.ok(response.body.loan.id);
});

// TEST 2: No authentication - 401 Unauthorized
test('should reject borrowing without authentication (401)', async () => {
  const response = await request(app)
    .post(`/api/books/${availableBook.id}/borrow`);

  assert.equal(response.status, 401);
});

// TEST 3: Wrong role - 403 Forbidden
test('should reject borrowing by a librarian (403)', async () => {
  const response = await request(app)
    .post(`/api/books/${availableBook.id}/borrow`)
    .set('Authorization', `Bearer ${librarianToken}`);

  assert.equal(response.status, 403);
});

// TEST 4: Book does not exist - 404 Not Found
test('should return 404 when the book does not exist', async () => {
  const response = await request(app)
    .post('/api/books/99999999/borrow')
    .set('Authorization', `Bearer ${memberToken}`);

  assert.equal(response.status, 404);
});

// TEST 5: Maximum loan limit reached - 409 Conflict
test('should reject borrowing when member has three active loans (409)', async () => {
  const response = await request(app)
    .post(`/api/books/${limitAttemptBook.id}/borrow`)
    .set('Authorization', `Bearer ${limitMemberToken}`);

  assert.equal(response.status, 409);
  assert.equal(
    response.body.message,
    'Maximum of 3 active loans allowed'
  );
});

// Clean up test data after all tests finish
after(async () => {
  if (createdMemberIds.length > 0) {
    await prisma.loan.deleteMany({
      where: {
        memberId: {
          in: createdMemberIds
        }
      }
    });
  }

  if (createdBookIds.length > 0) {
    await prisma.loan.deleteMany({
      where: {
        bookId: {
          in: createdBookIds
        }
      }
    });

    await prisma.book.deleteMany({
      where: {
        id: {
          in: createdBookIds
        }
      }
    });
  }

  if (createdMemberIds.length > 0) {
    await prisma.member.deleteMany({
      where: {
        id: {
          in: createdMemberIds
        }
      }
    });
  }

  await prisma.$disconnect();
});
