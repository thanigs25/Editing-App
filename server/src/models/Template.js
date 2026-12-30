import mongoose from 'mongoose';

const templateSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  type: { type: String, enum: ['image', 'video', 'preset'], default: 'image' },
  previewImage: { type: String, required: true },
  assetKey: { type: String, required: true, select: false },
  isPremium: { type: Boolean, default: false },
  price: { type: Number, min: 0, default: 0 },
  defaultText: { type: String, maxlength: 90, default: '' },
  defaultCaption: { type: String, maxlength: 90, default: '' },
  published: { type: Boolean, default: false },
  popularity: { type: Number, default: 0 },
}, { timestamps: true });

templateSchema.index({ title: 'text', description: 'text' });
templateSchema.index({ published: 1, isPremium: 1, createdAt: -1 });

export default mongoose.model('Template', templateSchema);
