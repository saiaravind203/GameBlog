import { getDBConnection } from '../database/db.js';

export async function toggleSavedPost(req, res){
    try{
        const { postId } = req.body;
        if(!postId){
            return res.status(400).json({success:false, message: 'Post ID is required'})
        }
        const userId = req.session.userId ?? req.session.user?.id;

        const db = await getDBConnection();
        const existingSavedPost = await db.get(
            `
            SELECT *
            FROM saved_posts
            WHERE user_id = ?
            AND post_id = ?
            `,
            [userId, postId]
        );

        if (existingSavedPost) {

            await db.run(
                `
                DELETE FROM saved_posts
                WHERE user_id = ?
                AND post_id = ?
                `,
                [userId, postId]
            );

            return res.status(200).json({
                success: true,
                saved: false,
                message: 'Post removed from saved posts'
            });
        }
        await db.run(
            `
            INSERT INTO saved_posts (
                user_id,
                post_id
            )
            VALUES (?, ?)
            `,
            [userId, postId]
        );

        return res.status(200).json({
            success: true,
            saved: true,
            message: 'Post saved successfully'
        });
    }
    catch(err){
        console.error('Toggle saved post error', err);
        return res.status(500).json({success: false, message: 'Failed to toggle saved post'})
    }
}

export async function getSavedPosts(req, res){
    try{
        const userId = req.session.userId ?? req.session.user?.id;
        const db = await getDBConnection();
        const savedPosts = await db.all(
            `
            SELECT
                posts.*,
                users.username
            FROM saved_posts
            JOIN posts
            ON saved_posts.post_id = posts.id
            JOIN users
            ON posts.user_id = users.id
            WHERE saved_posts.user_id = ?
            ORDER BY saved_posts.created_at DESC
            `,
            [userId]
        );
        return res.status(200).json({success: true, savedPosts})
    }
    catch(err){
        console.error('Get saved posts error', err);
        return res.status(500).json({success: false, message: 'Failed to get saved posts'})
    }
}