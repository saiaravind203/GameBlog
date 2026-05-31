import { getDBConnection } from "../database/db.js";

export async function createPost(req, res){
    try{
        const {title,description,image_url, platform, genre, tags, ai_summary } = req.body

        if(!title || !description || !platform || !genre){
            res.status(400).json({success: false, message: 'Title, description, platform and genre are required'})
        }
        const userId = req.session.userId ?? req.session.user?.id;
        const db = await getDBConnection();

        const result = await db.run(`INSERT INTO posts (user_id, title, description, image_url, platform,genre, tags, ai_summary) VALUES (?,?,?,?,?,?,?,?)`, [userId, title.trim(), description.trim(), image_url || null, platform.trim(), genre.trim(), tags || '', ai_summary || ''])
        res.status(201).json({success: true, message: 'Post created successfully', postId: result.lastID})
    }
    catch(err){
        console.error('error',err);

        return res.status(500).json({success: false, message: 'Failed to create the post'})
    }
}

