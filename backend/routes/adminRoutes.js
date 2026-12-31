import crypto from 'crypto';
import express from 'express';

// Pass in your existing Mongoose message model
 export default function adminRoutes(Message) {
  const router = express.Router();
  const hash = (value) => crypto.createHash('sha256').update(value).digest();

  // Every route below needs the correct admin key
  router.use((req, res, next) => {
    const expected = process.env.ADMIN_KEY;
    const given = req.get('x-admin-key') || '';
    if (!expected || !crypto.timingSafeEqual(hash(given), hash(expected))) {
      return res.status(401).json({ success: false, error: 'Wrong password.' });
    }
    next();
  });

  router.get('/messages', async (req, res) => {
    try {
      const messages = await Message.find().sort({ _id: -1 });
      res.json({ success: true, messages });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, error: 'Could not load messages.' });
    }
  });

  router.delete('/messages/:id', async (req, res) => {
    try {
      const deleted = await Message.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ success: false, error: 'Message not found.' });
      res.json({ success: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, error: 'Could not delete.' });
    }
  });

  return router;
};
