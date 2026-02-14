import express from 'express';
import cors from 'cors';
import tasksRouter from './routes/tasks.js';
import eventsRouter from './routes/events.js';
import chatRouter from './routes/chat.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/tasks', tasksRouter);
app.use('/api/events', eventsRouter);
app.use('/api/chat', chatRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
