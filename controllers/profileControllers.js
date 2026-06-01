import {getDBConnection} from '../database/db.js';

export async function getProfile(req, res){
    try{
        const userId = req.session.userId ?? req.session.user?.id;
        const db = await getDBConnection();
        const user = await db.get(`SELECT id,username,email,created_at FROM users WHERE id = ?`, [userId]);
        return res.status(200).json({success: true, user});
    }
    catch(err){
        console.error('Error fetching profile', err);
        return res.status(500).json({success:false, message: 'Failed to fetch profile'})
    }
}

export async function getMyPosts(req,res){
    try{
        const userId = req.session.userId ?? req.session.user?.id;
        const db = await getDBConnection();
        const posts = await db.all(`SELECT * FROM posts WHERE user_id = ? ORDER BY created_at DESC`, [userId]);
        return res.status(200).json({success: true, posts})
    }
    catch(err){
        console.error('Error fetching my posts', err);
        return res.status(500).json({success:false, message: 'Failed to fetch my posts'})
    }
}

export async function getProfileStats(req, res){
    try {

        const userId =
            req.session.userId ??
            req.session.user?.id;

        const db = await getDBConnection();

        const totalPosts = await db.get(
            `
            SELECT COUNT(*) AS count
            FROM posts
            WHERE user_id = ?
            `,
            [userId]
        );

        const savedPosts = await db.get(
            `
            SELECT COUNT(*) AS count
            FROM saved_posts
            WHERE user_id = ?
            `,
            [userId]
        );

        const totalComments = await db.get(
            `
            SELECT COUNT(*) AS count
            FROM comments
            WHERE user_id = ?
            `,
            [userId]
        );

        const totalLikesReceived = await db.get(
            `
            SELECT COUNT(*) AS count
            FROM likes
            WHERE post_id IN (
                SELECT id
                FROM posts
                WHERE user_id = ?
            )
            `,
            [userId]
        );

        return res.status(200).json({
            success: true,
            stats: {
                totalPosts: totalPosts.count,
                savedPosts: savedPosts.count,
                totalComments: totalComments.count,
                totalLikesReceived: totalLikesReceived.count
            }
        });

    } catch (err) {

        console.error('Stats Error:', err);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch stats'
        });

    }
}