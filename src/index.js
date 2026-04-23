import express from 'express';
import dotenv from 'dotenv';
import usersRouter from './routes/users.js';
import { pool } from './db.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/users', usersRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

const start = async () => {
  try {
    await pool.query('SELECT 1');
    app.listen(port, () => {
      console.log(`Server started on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to connect to PostgreSQL:', error);
    process.exit(1);
  }
};

start();
