import {createComment, getCommentsByPostId} from '../controllers/commentControllers.js';
import express from 'express';
import { requireAuth } from '../middleware/requireAuth.js';

export const commentRouter = express.Router();

commentRouter.post('/', requireAuth, createComment);
commentRouter.get('/post/:postId', getCommentsByPostId);