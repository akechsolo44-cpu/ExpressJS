# Student Management System — Session 12

A beginner-friendly web application demonstrating a dynamic user interface, a Python Flask REST API, and an SQLite database.

## Requirements
- Python 3.9 or newer
- pip

## Run on Windows (PowerShell)

1. Extract the project ZIP file.
2. Open PowerShell in the extracted `student_management_system` folder.
3. (Recommended) Create a virtual environment:

   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

4. Install Flask:

   ```powershell
   python -m pip install -r requirements.txt
   ```

5. Start the application:

   ```powershell
   python app.py
   ```

6. Open this address in your browser:

   http://127.0.0.1:5000

The `students.db` SQLite database is created automatically the first time the application starts.

## Features
- Dashboard statistics retrieved from the API/database
- List and search student records
- Create, read, update, and delete student records (CRUD)
- Input validation and duplicate student-number handling
- Responsive layout for desktop and mobile screens

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | List/search students |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/<id>` | Update a student |
| DELETE | `/api/students/<id>` | Delete a student |
| GET | `/api/stats` | Retrieve dashboard statistics |

## Project structure

```text
student_management_system/
├── app.py
├── requirements.txt
├── README.md
├── students.db        (created automatically)
├── templates/
│   └── index.html
└── static/
    ├── app.js
    └── style.css
```

## How the components connect
The browser loads the HTML, CSS, and JavaScript interface from Flask. JavaScript uses the Fetch API to send HTTP requests to Flask endpoints. Flask validates the requests and reads or changes records in SQLite using parameterized SQL queries. The API returns JSON, and JavaScript updates the page with the returned data without requiring a full page reload.

## Suggested demonstration
1. Open the dashboard and note the initial statistics.
2. Add a student and confirm the new record appears.
3. Search for that student.
4. Edit the student's course or year level.
5. Confirm the dashboard statistics update when relevant.
6. Delete the test student and confirm it disappears.
