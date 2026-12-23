# Library Management API

A RESTful API for managing a library system, built with Node.js, Express.js, Prisma ORM, and SQLite.

## Features

- Manage books, authors, and categories.
- Retrieve all records or individual records by ID.
- Create new records using POST.
- Update existing records using PUT.
- Delete books.
- Validate request data using Zod.
- Validate resource IDs.
- Centralized error handling.
- Persistent data storage using SQLite and Prisma.

## Technologies Used

- Node.js
- Express.js
- Prisma ORM (v6.19.3)
- SQLite
- Zod
- Nodemon

## Installation

1. Clone or download this repository.
2. Open the project directory.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root:

   ```env
   DATABASE_URL="file:./dev.db"
   ```

5. Apply database migrations:

   ```bash
   npx prisma migrate dev
   ```

6. Generate Prisma Client if necessary:

   ```bash
   npx prisma generate
   ```

7. Start the development server:

   ```bash
   npm run dev
   ```

   Alternatively, start the server normally:

   ```bash
   npm start
   ```

The server runs at:

`http://localhost:8000`

## API Resources and Endpoints

### 1. Books

Base URL: `/api/books`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/books` | Retrieve all books |
| GET | `/api/books/:id` | Retrieve a book by ID |
| POST | `/api/books` | Create a new book |
| PUT | `/api/books/:id` | Update an existing book |
| DELETE | `/api/books/:id` | Delete a book |

### 2. Authors

Base URL: `/api/authors`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/authors` | Retrieve all authors |
| GET | `/api/authors/:id` | Retrieve an author by ID |
| POST | `/api/authors` | Create a new author |
| PUT | `/api/authors/:id` | Update an existing author |

### 3. Categories

Base URL: `/api/categories`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/categories` | Retrieve all categories |
| GET | `/api/categories/:id` | Retrieve a category by ID |
| POST | `/api/categories` | Create a new category |
| PUT | `/api/categories/:id` | Update an existing category |

## Example Requests

All POST and PUT requests use the `application/json` content type.

### Create a Book

**Endpoint:** `POST /api/books`

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "year": 2008,
  "category": "Programming",
  "stock": 1
}
```

### Create an Author

**Endpoint:** `POST /api/authors`

```json
{
  "name": "Robert C. Martin",
  "biography": "American software engineer and author known for his work on software craftsmanship.",
  "country": "United States"
}
```

### Create a Category

**Endpoint:** `POST /api/categories`

```json
{
  "name": "Software Engineering",
  "description": "Books covering software development, programming practices, and software architecture."
}
```

## Validation Rules

- All required fields must be provided when creating or updating records.
- String fields must not be empty.
- Book year must be a non-negative integer.
- Book availability must be a Boolean (`true` or `false`).
- Resource IDs must be positive integers.
- IDs are generated automatically by Prisma.

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid request data or resource ID |
| 404 | Resource or route not found |
| 500 | Internal server error |


## Loan Limit Business Rule

The system allows each member to have a maximum of three active loans at a time.

This rule is implemented in the loan service (`loanService.js`) rather than middleware because it is business logic, not an HTTP-level concern.

The service checks the member's current active loans before creating a new loan. If the member already has three active loans, the system rejects the request with HTTP 409 (Conflict).

Implementing this rule in the service layer keeps the business logic reusable and independent of the HTTP request-handling process.


## Database

The project uses SQLite as its database and Prisma ORM for database operations.

The Prisma schema defines three models:

- `Book`
- `Author`
- `Category`

Database migrations are stored in the `prisma/migrations` directory.

## Author

Library Management API Project