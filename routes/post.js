import express from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { createPost, getPostById, getAllPosts } from '../controllers/postControllers.js';

export const postRouter = express.Router();

postRouter.post('/', requireAuth, createPost);
postRouter.get('/:id', getPostById);
postRouter.get('/', getAllPosts);