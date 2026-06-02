import express from 'express';
import { authRouter } from './routes/auth.js';
import { postRouter } from './routes/post.js';
import { commentRouter } from './routes/comment.js';
import { likeRouter } from './routes/likes.js';
import { savedPostRouter } from './routes/savedpost.js';
import { profileRouter } from './routes/profileroutes.js';
import session from 'express-session';
import dotenv from 'dotenv'
dotenv.config();

const app = express();
const PORT = 8000;
const secretKey = process.env.SESSION_SECRET

app.use(express.json());

app.use(session({
    secret: secretKey,
    resave: false,
    saveUninitialized: false,
    cookie:{
        maxAge: 1000 * 60 * 60 * 24,
        httpOnly:true,
        sameSite: 'lax'
    }
}))

app.use(express.static('public'))


app.use('/api/auth', authRouter);
app.use('/api/posts', postRouter);
app.use('/api/comments', commentRouter);
app.use('/api/likes', likeRouter);
app.use('/api/saved-posts', savedPostRouter);
app.use('/api/profile', profileRouter);
 
app.listen(PORT, () => { 
  console.log(`Server running at http://localhost:${PORT}`)
}).on('error', (err) => {
  console.error('Failed to start server:', err)
}) 