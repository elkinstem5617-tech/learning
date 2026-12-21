import express from 'express';
import usersRouter from './routes/users.js';
import { errorHandler } from './middleware/errorHandler.js';
import { port,nodeEnv } from './config.js';
const app = express();
app.use(express.json());
app.use((req, res, next) => {
  console.log(`method: ${req.method}, url: ${req.url}`);
  next();
});
app.use('/users', usersRouter);

app.get('/', (req, res) => {
  res.send('Привет, это мой сервер!');
});

app.get('/test-error', (req, res) => {
  throw new Error('Database connection failed');
});

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});

