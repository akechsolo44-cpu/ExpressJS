
const express = require('express');
const router = express.Router();

const { requireAuth } = require('../middleware');
const db = require('../db');

// GET tasks by optional category
router.get('/category{/:name}', async (req, res) => {
  const category = req.params.name;

  let sql = 'SELECT * FROM tasks';
  const params = [];

  if (category) {
    sql += ' WHERE LOWER(category) = LOWER(?)';
    params.push(category);
  }

  const [tasks] = await db.promise().query(sql, params);

  res.status(200).json(tasks);
});

// GET all tasks
router.get('/', async (req, res) => {
  const [tasks] = await db.promise().query(
    'SELECT * FROM tasks'
  );

  res.status(200).json(tasks);
});

// GET, UPDATE, and DELETE one task
router.route('/:id')

// GET one task
.get(async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: 'Invalid task ID'
    });
  }

  const [tasks] = await db.promise().query(
    'SELECT * FROM tasks WHERE id = ?',
    [id]
  );

  if (tasks.length === 0) {
    const error = new Error('Task not found');
    error.status = 404;
    throw error;
  }

  res.status(200).json(tasks[0]);
})

// UPDATE one task
.put(async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: 'Invalid task ID'
    });
  }

  const { title, priority, done, category, dueDate } = req.body;

  if (
    !title ||
    !priority ||
    typeof done !== 'boolean' ||
    !category ||
    !dueDate
  ) {
    return res.status(400).json({
      message: 'Please provide all required task fields'
    });
  }

  // Check whether the task exists before updating
  const [existingTasks] = await db.promise().query(
    'SELECT * FROM tasks WHERE id = ?',
    [id]
  );

  if (existingTasks.length === 0) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  await db.promise().query(
    `UPDATE tasks
     SET title = ?, priority = ?, done = ?, category = ?, dueDate = ?
     WHERE id = ?`,
    [title, priority, done, category, dueDate, id]
  );

  const [updatedTasks] = await db.promise().query(
    'SELECT * FROM tasks WHERE id = ?',
    [id]
  );

  res.status(200).json({
    message: 'Task updated successfully',
    task: updatedTasks[0]
  });
})

// DELETE one task (authentication required)
.delete(requireAuth, async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: 'Invalid task ID'
    });
  }

  const [tasks] = await db.promise().query(
    'SELECT * FROM tasks WHERE id = ?',
    [id]
  );

  if (tasks.length === 0) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  await db.promise().query(
    'DELETE FROM tasks WHERE id = ?',
    [id]
  );

  res.status(200).json({
    message: 'Task deleted successfully',
    task: tasks[0]
  });
});

// POST - Create a new task
router.post('/', async (req, res) => {
  const { title, priority, done, category, dueDate } = req.body;

  if (
    !title ||
    !priority ||
    typeof done !== 'boolean' ||
    !category ||
    !dueDate
  ) {
    return res.status(400).json({
      message: 'Please provide all required task fields'
    });
  }

  const [result] = await db.promise().query(
    `INSERT INTO tasks (title, priority, done, category, dueDate)
     VALUES (?, ?, ?, ?, ?)`,
    [title, priority, done, category, dueDate]
  );

  const [newTasks] = await db.promise().query(
    'SELECT * FROM tasks WHERE id = ?',
    [result.insertId]
  );

  res.status(201).json({
    message: 'Task created successfully',
    task: newTasks[0]
  });
});

module.exports = router;
