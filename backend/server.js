import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import assignmentRoutes from './routes/assignmentRoutes.js';
import { notFound, errorHandler } from './middleware/error.js';

for (const key of ['MONGO_URI', 'JWT_SECRET', 'CLIENT_URL']) {
  if (!process.env[key]) throw new Error(`Missing environment variable: ${key}`);
}

const app = express();
app.set('trust proxy', 1); // correct client IP behind a hosting proxy
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }), authRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use(notFound);
app.use(errorHandler);

await connectDB();
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on port ${port}`));
