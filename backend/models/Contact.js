import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: false },
  status: { type: String, default: 'active' }, 
  avatarColor: { type: String, required: false },
  revenue: { type: Number, default: 0 }
}, { timestamps: true });

export const Contact = mongoose.model('Contact', schema);
