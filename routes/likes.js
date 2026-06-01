import epxress from 'express';

import { requireAuth } from '../middleware/requireAuth.js';
import { toggleLike, getPostLikes } from '../controllers/likeControllers.js';

export const likeRouter = epxress.Router();

likeRouter.post('/toggle', requireAuth, toggleLike);
likeRouter.get('/:postId', getPostLikes);