from flask import Flask, jsonify, request, render_template
import sqlite3
from pathlib import Path

app = Flask(__name__)
DATABASE = Path(__file__).with_name("students.db")


def get_db_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    with get_db_connection() as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS students (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                student_number TEXT NOT NULL UNIQUE,
                full_name TEXT NOT NULL,
                email TEXT NOT NULL,
                course TEXT NOT NULL,
                year_level INTEGER NOT NULL
            )
        """)
        connection.commit()


@app.route("/")
def home():
    return render_template("index.html")


@app.get("/api/students")
def get_students():
    search = request.args.get("search", "").strip()
    with get_db_connection() as connection:
        rows = connection.execute("""
            SELECT * FROM students
            WHERE student_number LIKE ? OR full_name LIKE ?
               OR email LIKE ? OR course LIKE ?
            ORDER BY id DESC
        """, (f"%{search}%",) * 4).fetchall()
    return jsonify([dict(row) for row in rows])


@app.get("/api/stats")
def get_stats():
    with get_db_connection() as connection:
        total = connection.execute(
            "SELECT COUNT(*) FROM students"
        ).fetchone()[0]
        courses = connection.execute(
            "SELECT COUNT(DISTINCT course) FROM students"
        ).fetchone()[0]
        year_one = connection.execute(
            "SELECT COUNT(*) FROM students WHERE year_level = 1"
        ).fetchone()[0]
    return jsonify({
        "total_students": total,
        "total_courses": courses,
        "first_year_students": year_one
    })


@app.post("/api/students")
def add_student():
    data = request.get_json(silent=True) or {}
    required = ["student_number", "full_name", "email", "course", "year_level"]
    if any(not str(data.get(field, "")).strip() for field in required):
        return jsonify({"error": "Please complete all fields."}), 400

    try:
        year_level = int(data["year_level"])
        if year_level < 1 or year_level > 6:
            raise ValueError
    except (TypeError, ValueError):
        return jsonify({"error": "Year level must be a number from 1 to 6."}), 400

    try:
        with get_db_connection() as connection:
            cursor = connection.execute("""
                INSERT INTO students
                (student_number, full_name, email, course, year_level)
                VALUES (?, ?, ?, ?, ?)
            """, (
                data["student_number"].strip(),
                data["full_name"].strip(),
                data["email"].strip(),
                data["course"].strip(),
                year_level
            ))
            connection.commit()
            student_id = cursor.lastrowid
            row = connection.execute(
                "SELECT * FROM students WHERE id = ?", (student_id,)
            ).fetchone()
        return jsonify(dict(row)), 201
    except sqlite3.IntegrityError:
        return jsonify({"error": "That student number is already registered."}), 409


@app.put("/api/students/<int:student_id>")
def update_student(student_id):
    data = request.get_json(silent=True) or {}
    required = ["student_number", "full_name", "email", "course", "year_level"]
    if any(not str(data.get(field, "")).strip() for field in required):
        return jsonify({"error": "Please complete all fields."}), 400
    try:
        year_level = int(data["year_level"])
        if year_level < 1 or year_level > 6:
            raise ValueError
    except (TypeError, ValueError):
        return jsonify({"error": "Year level must be a number from 1 to 6."}), 400

    try:
        with get_db_connection() as connection:
            cursor = connection.execute("""
                UPDATE students
                SET student_number=?, full_name=?, email=?, course=?, year_level=?
                WHERE id=?
            """, (
                data["student_number"].strip(),
                data["full_name"].strip(),
                data["email"].strip(),
                data["course"].strip(),
                year_level,
                student_id
            ))
            connection.commit()
            if cursor.rowcount == 0:
                return jsonify({"error": "Student not found."}), 404
            row = connection.execute(
                "SELECT * FROM students WHERE id=?", (student_id,)
            ).fetchone()
        return jsonify(dict(row))
    except sqlite3.IntegrityError:
        return jsonify({"error": "That student number is already registered."}), 409


@app.delete("/api/students/<int:student_id>")
def delete_student(student_id):
    with get_db_connection() as connection:
        cursor = connection.execute(
            "DELETE FROM students WHERE id=?", (student_id,)
        )
        connection.commit()
    if cursor.rowcount == 0:
        return jsonify({"error": "Student not found."}), 404
    return jsonify({"message": "Student deleted successfully."})


if __name__ == "__main__":
    initialize_database()
    app.run(debug=True)
