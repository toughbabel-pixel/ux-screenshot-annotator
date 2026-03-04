import express from 'express';
import cors from 'cors';
import reportRouter from './routes/report.js';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/reports', reportRouter);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
