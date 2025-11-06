import express from 'express';
import cors from 'cors';
import { pool } from './config/database';
import todosRouter from './routes/todos';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/todos', todosRouter);

const PORT = 3000;

app.listen(PORT, async () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log('📦 DATABASE_URL:', process.env.DATABASE_URL ? 'OK' : 'MISSING');
});
