import express from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { getProfile, getMyPosts, getProfileStats } from '../controllers/profileControllers.js';

export const profileRouter = express.Router();

profileRouter.get('/', requireAuth, getProfile);

profileRouter.get('/posts', requireAuth, getMyPosts);

profileRouter.get('/stats', requireAuth, getProfileStats);