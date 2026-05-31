import express from 'express';
import { registerUser, authenticateUser } from '../controllers/authControllers.js';

export const authRouter = express.Router();

authRouter.post('/signup', registerUser);
authRouter.post('/signin', authenticateUser);