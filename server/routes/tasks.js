const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all tasks
router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM tasks ORDER BY id ASC');
  res.json(result.rows);
});

// Add new task
router.post('/', async (req, res) => {
  const { text } = req.body;
  const result = await db.query(
    'INSERT INTO tasks (text) VALUES ($1) RETURNING *',
    [text]
  );
  res.status(201).json(result.rows[0]);
});

// Update task
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { text, isdone } = req.body;
  const result = await db.query(
    'UPDATE tasks SET text = $1, isdone = $2 WHERE id = $3 RETURNING *',
    [text, isdone, id]
  );
  res.json(result.rows[0]);
});

// Delete task
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  await db.query('DELETE FROM tasks WHERE id = $1', [id]);
  res.sendStatus(204);
});

module.exports = router;
