import express from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { toggleSavedPost, getSavedPosts } from '../controllers/savedPostControllers.js';

export const savedPostRouter = express.Router();

savedPostRouter.post('/toggle', requireAuth, toggleSavedPost);
savedPostRouter.get('/', requireAuth, getSavedPosts);