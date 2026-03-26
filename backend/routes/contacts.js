import express from 'express';
import { Contact } from '../models/Contact.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const items = await Contact.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  const item = new Contact(req.body);
  try {
    const saved = await item.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
