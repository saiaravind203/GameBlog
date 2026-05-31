import express from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { createPost} from '../controllers/postControllers.js';

export const postRouter = express.Router();

postRouter.post('/', requireAuth, createPost);