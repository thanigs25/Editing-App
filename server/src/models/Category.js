import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, unique: true, maxlength: 80 },
  slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
  description: { type: String, trim: true, maxlength: 300, default: '' },
}, { timestamps: true });

export default mongoose.model('Category', categorySchema);
