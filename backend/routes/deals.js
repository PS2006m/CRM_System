import express from 'express';
import { Deal } from '../models/Deal.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const items = await Deal.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  const item = new Deal(req.body);
  try {
    const saved = await item.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
    try {
        const item = await Deal.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(item);
    } catch(err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;
