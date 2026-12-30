import { Router } from 'express';
import { z } from 'zod';
import Category from '../models/Category.js';
import Template from '../models/Template.js';

const router = Router();
const querySchema = z.object({
  q: z.string().trim().max(100).optional(),
  type: z.enum(['image', 'video', 'preset']).optional(),
  category: z.string().trim().regex(/^[a-z0-9-]+$/).optional(),
  access: z.enum(['free', 'premium']).optional(),
  sort: z.enum(['popular', 'newest', 'price-low', 'price-high']).default('popular'),
  limit: z.coerce.number().int().min(1).max(60).default(24),
});

router.get('/', async (req, res, next) => {
  try {
    const query = querySchema.safeParse(req.query);
    if (!query.success) {
      return res.status(400).json({ message: 'Invalid catalog filters.', errors: query.error.flatten().fieldErrors });
    }
    const { q, type, category, access, sort, limit } = query.data;
    const filter = { published: true };
    if (type) filter.type = type;
    if (category) {
      const match = await Category.findOne({ slug: category }).select('_id').lean();
      filter.category = match?._id || null;
    }
    if (access) filter.isPremium = access === 'premium';
    if (q) filter.$text = { $search: q };
    const sortOrder = {
      popular: { popularity: -1, createdAt: -1 },
      newest: { createdAt: -1 },
      'price-low': { price: 1, createdAt: -1 },
      'price-high': { price: -1, createdAt: -1 },
    };
    const items = await Template.find(filter)
      .select('title slug description category type previewImage isPremium price defaultText defaultCaption popularity')
      .populate('category', 'name slug')
      .sort(sortOrder[sort])
      .limit(limit)
      .lean();
    res.json({ data: items });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const byId = /^[a-f\d]{24}$/i.test(req.params.id);
    const template = await Template.findOne({
      published: true,
      [byId ? '_id' : 'slug']: req.params.id,
    })
      .select('title slug description category type previewImage isPremium price defaultText defaultCaption')
      .populate('category', 'name slug')
      .lean();
    if (!template) return res.status(404).json({ message: 'Template not found.' });
    res.json({ data: template });
  } catch (error) {
    next(error);
  }
});

export default router;
