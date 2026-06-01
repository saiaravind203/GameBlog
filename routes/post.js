import express from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { createPost, getPostById, getAllPosts, deletePost } from '../controllers/postControllers.js';

export const postRouter = express.Router();

postRouter.post('/', requireAuth, createPost);
postRouter.get('/:id', getPostById);
postRouter.get('/', getAllPosts);
postRouter.delete('/:id', requireAuth, deletePost);