import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { first_name, last_name, age } = req.body;
    if (!first_name || !last_name || typeof age !== 'number') {
      return res.status(400).json({ error: 'first_name, last_name and age are required' });
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const result = await pool.query(
      'INSERT INTO users (first_name, last_name, age, created_at, updated_at) VALUES ($1, $2, $3, $4, $4) RETURNING *',
      [first_name, last_name, age, timestamp]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

router.get('/', async (_req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, age } = req.body;
    const fields = [];
    const values = [];

    if (first_name !== undefined) {
      fields.push('first_name = $' + (values.length + 1));
      values.push(first_name);
    }
    if (last_name !== undefined) {
      fields.push('last_name = $' + (values.length + 1));
      values.push(last_name);
    }
    if (age !== undefined) {
      if (typeof age !== 'number') {
        return res.status(400).json({ error: 'age must be a number' });
      }
      fields.push('age = $' + (values.length + 1));
      values.push(age);
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    const timestamp = Math.floor(Date.now() / 1000);
    fields.push('updated_at = $' + (values.length + 1));
    values.push(timestamp);
    values.push(id);

    const query = `UPDATE users SET ${fields.join(', ')} WHERE id = $${values.length} RETURNING *`;
    const result = await pool.query(query, values);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(204).end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

export default router;
