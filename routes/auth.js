import express from 'express';
import { registerUser, authenticateUser, logoutUser, checkAuth } from '../controllers/authControllers.js';
import { requireAuth } from '../middleware/requireAuth.js';

export const authRouter = express.Router();

authRouter.post('/signup', registerUser);
authRouter.post('/signin', authenticateUser);
authRouter.post('/signout', requireAuth, logoutUser);
authRouter.get('/me', checkAuth);