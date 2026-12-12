# To-Do List API

## Project Information

- **Student:** Student 001
- **Project:** Task Management System
- **Project Type:** REST API
- **Technology:** Node.js and Express 5
- **Database:** MySQL-compatible MariaDB (XAMPP)
- **Database Driver:** mysql2

## Description

The To-Do List API is a RESTful API built using Node.js and Express 5. It allows users to manage tasks through HTTP requests.

The API supports creating, retrieving, updating, and deleting tasks. It also provides category filtering, wildcard path handling, authentication middleware, request logging, and centralized error handling.

Task data is stored persistently in a MySQL-compatible database using the mysql2 package. This means task records remain available even after the Express server restarts.

No frontend is included in this project.

## Project Structure

```text
todo-list-api/
├── index.js
├── middleware.js
├── db.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
└── routes/
    └── tasks.js
```

## Requirements

Before running the project, make sure you have:

- Node.js and npm installed.
- XAMPP installed.
- Apache and MySQL modules running in XAMPP.
- phpMyAdmin available through XAMPP.

## Database Setup

1. Open the XAMPP Control Panel.
2. Start the Apache and MySQL modules.
3. Open phpMyAdmin at:

   `http://localhost/phpmyadmin`

4. Open the SQL tab and execute the following SQL commands:

```sql
CREATE DATABASE IF NOT EXISTS todo_list_db;

USE todo_list_db;

CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    priority VARCHAR(50) NOT NULL,
    done BOOLEAN NOT NULL DEFAULT FALSE,
    category VARCHAR(100) NOT NULL,
    dueDate DATE NOT NULL
);
```

5. If setting up a fresh database, you can insert sample records:

```sql
INSERT INTO tasks (title, priority, done, category, dueDate)
VALUES
('Study Express Routing', 'High', FALSE, 'College', '2026-11-15'),
('Complete Programming Assignment', 'High', FALSE, 'College', '2026-11-18'),
('Clean the bedroom', 'Low', TRUE, 'Personal', '2026-11-14'),
('Buy groceries', 'Medium', FALSE, 'Personal', '2026-11-16'),
('Practice JavaScript', 'Medium', FALSE, 'Learning', '2026-11-20');
```

**Note:** Execute the sample INSERT statements only once to avoid creating duplicate records.

## Database Connection

The database connection is configured in `db.js`.

Default local XAMPP configuration:

| Setting | Value |
|---|---|
| Host | `localhost` |
| User | `root` |
| Password | Empty by default |
| Database | `todo_list_db` |
| Port | `3306` |

If your MySQL/MariaDB credentials or port are different, update the connection settings in `db.js`.

## Installation

1. Clone or download the project.
2. Open the project folder in your terminal.
3. Install the dependencies:

```bash
npm install
```

4. Make sure XAMPP Apache and MySQL are running.
5. Start the development server:

```bash
npm run dev
```

The API runs at:

`http://localhost:3000`

To start the application without Nodemon, use:

```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task (authentication required) |
| GET | `/tasks/category` | Retrieve all tasks |
| GET | `/tasks/category/:name` | Filter tasks by category |
| GET | `/files/*path` | Capture wildcard file path |
| ANY | Unknown routes | Return 404 error |

## Task Object Structure

Each task contains:

- `id`: Unique task identifier generated automatically by the database.
- `title`: Task title.
- `priority`: Task priority.
- `done`: Task completion status (Boolean).
- `category`: Task category.
- `dueDate`: Task deadline.

## Authentication

The DELETE endpoint requires an authentication header.

| Header | Value |
|---|---|
| `x-auth-token` | `mysecrettoken` |

Without a valid token, the API returns HTTP 401 Unauthorized.

Example request header:

```text
x-auth-token: mysecrettoken
```

## HTTP Status Codes

- `200 OK`: Request completed successfully.
- `201 Created`: New task successfully created.
- `400 Bad Request`: Required task fields are missing or the task ID is invalid.
- `401 Unauthorized`: Authentication token is missing or invalid.
- `404 Not Found`: Requested task or route does not exist.
- `500 Internal Server Error`: Unexpected server error.

## Middleware

The project uses:

- **Logger:** Logs incoming HTTP methods and URLs.
- **Authentication:** Protects the DELETE endpoint.
- **Not Found Handler:** Handles unknown routes.
- **Error Handler:** Centralizes error responses.

## Technologies Used

- Node.js
- Express 5
- JavaScript
- MySQL-compatible MariaDB
- mysql2
- XAMPP
- phpMyAdmin
- Nodemon
- Postman or Thunder Client for API testing

## Notes

- Task records are stored in the database rather than an in-memory JavaScript array.
- Task data persists after the Express server restarts.
- The database must be running before the API can perform database operations.
- This project does not include a frontend.
- The API was tested using Postman or Thunder Client.
