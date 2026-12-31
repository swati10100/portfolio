import adminRoutes from './routes/adminRoutes.js';
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/db.js';
import contactRoutes from './routes/contactRoutes.js';
import Message from './models/Message.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Backend is ready' });
});

app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes(Message));
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});