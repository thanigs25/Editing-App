import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from './config/database.js';
import Category from './models/Category.js';
import Template from './models/Template.js';

const categories = [
  ['Instagram Reels', 'instagram-reels'], ['YouTube Thumbnails', 'youtube-thumbnails'],
  ['Instagram Posts', 'instagram-posts'], ['Birthday Edits', 'birthday-edits'],
  ['Wedding Edits', 'wedding-edits'], ['Cinematic Videos', 'cinematic-videos'],
  ['Photo Editing Presets', 'photo-presets'], ['Motivational Videos', 'motivational-videos'],
  ['Cricket and Sports Edits', 'sports-edits'], ['Business Promotional Videos', 'business-videos'],
];

try {
  await connectDatabase();
  const categoryIds = new Map();
  for (const [name, slug] of categories) {
    const category = await Category.findOneAndUpdate({ slug }, { $setOnInsert: { name, slug } }, { upsert: true, new: true });
    categoryIds.set(slug, category._id);
  }
  console.log(`Ready: ${categoryIds.size} categories. Add approved template records from the admin workflow before publishing.`);
} catch (error) {
  console.error('Seed failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
