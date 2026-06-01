import { getDBConnection } from "../database/db.js";

export async function createComment(req,res){
    try {
        const { postId, comment } = req.body;
        if(!postId || !comment){
            res.status(400).json({success: false, meesage: "comment is required"})
        }
        const userId = req.session.userId ?? req.session.user?.id;

        const db = await getDBConnection();

        const post = await db.get(`SELECT id FROM posts WHERE id=?`,[postId])
        if(!post){
            res.status(400).json({success: false, meesage: "post doesn't exists"})
        }

        const result = await db.run(`INSERT INTO comments (
                post_id,
                user_id,
                comment
            )
            VALUES (?, ?, ?)
            `,
            [
                postId,
                userId,
                comment.trim()
            ]
        );
        res.status(201).json({success:true, message:" Comment added successfully",commentId: result.lastID })
        
    }catch(err){
        console.error('comment error',err)
        res.status(500).json({success:false, message: "Failed to create the comment"})
    }
}

export async function getCommentsByPostId(req, res){
    try{
        const {postId} = req.params;
        const db = await getDBConnection();
        const comments = await db.all(
            `
            SELECT
                comments.id,
                comments.comment,
                comments.created_at,
                users.username
            FROM comments
            JOIN users
            ON comments.user_id = users.id
            WHERE comments.post_id = ?
            ORDER BY comments.created_at DESC
            `,
            [postId]
        );
        res.status(200).json({success:true, comments})
    }catch(err){
        console.error('Error fetching comments', err);
        res.status(500).json({success:false, message: "Failed to fetch comments"})
    }
}