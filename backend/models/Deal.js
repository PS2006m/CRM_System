import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  title: { type: String, required: true },
  value: { type: Number, required: true },
  stage: { type: String, required: true, enum: ['Discovery', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'] },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact', required: false },
  ownerName: { type: String, required: true },
  probability: { type: Number, default: 50 },
  dueDate: { type: Date, required: false }
}, { timestamps: true });

export const Deal = mongoose.model('Deal', schema);
