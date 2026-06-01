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

export async function getPostById(req, res){
    try{
        const { id } = req.params;
        const db = await getDBConnection();
        const post = await db.get(`
            SELECT
                posts.*,
                users.username
            FROM posts
            JOIN users
            ON posts.user_id = users.id
            WHERE posts.id = ?
            `,
            [id]);
        if(!post){
            res.status(404).json({success: false, message: 'Post not found'})
        }
        res.status(200).json({success: true, post})
    }
    catch(err){
        console.error('Error fetching post', err);
        res.status(500).json({success:false, message: 'Failed to fetch the post'})
    }
}

export async function getAllPosts(req, res){
    try{
        const { platform, search, genre } = req.query;
         
        const db = await getDBConnection();
        
        let query = `
            SELECT
                posts.*,
                users.username
            FROM posts
            JOIN users
            ON posts.user_id = users.id
        `
        const params = [];
        const conditions = [];
        // Platform Filter
        if (platform) {
            conditions.push(`posts.platform = ?`);
            params.push(platform);
        }

        // Search Filter
        if (search) {
            conditions.push(`posts.title LIKE ?`);
            params.push(`%${search}%`);
        }
        if(genre){
            conditions.push('LOWER(posts.genre) = LOWER(?)');
            params.push(genre);
        }

        // Build WHERE clause dynamically
        if (conditions.length > 0) {
            query += ` WHERE ` + conditions.join(' AND ');
        }
        query += `ORDER BY posts.created_at DESC`

        const posts = await db.all(query, params);
        if(!posts || posts.length === 0){
            return res.status(404).json({success: false, message: 'No posts found'})
        }
        res.status(200).json({success: true, posts, count: posts.length})
    }catch (err){
        console.error(`Error fetching posts`, err);
        res.status(500).json({success: false, message: 'Failed to fetch posts'})
    }
}

export async function deletePost (req, res){
    try{
        const {id} = req.params;
        const userId = req.session.userId ?? req.session.user?.id;
        const db = await getDBConnection();
        const post = await db.get(`SELECT * FROM posts WHERE id = ?`, [id]);
        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }
        if (post.user_id !== userId) {
            return res.status(403).json({
                success: false,
                message: 'Unauthorized'
            });
        }
        await db.run(
            `DELETE FROM comments WHERE post_id = ?`,
            [id]
        );

        await db.run(
            `DELETE FROM likes WHERE post_id = ?`,
            [id]
        );

        await db.run(
            `DELETE FROM saved_posts WHERE post_id = ?`,
            [id]
        );
        await db.run(
            `
            DELETE FROM posts
            WHERE id = ?
            `,
            [id]
        );
        res.status(200).json({success: true, message: 'Post deleted successfully'})
    } catch (err) {
        console.error('Error deleting post', err);
        res.status(500).json({success: false, message: 'Failed to delete the post'})
    }
}

export async function updatePost(req, res) {

    try {

        const { id } = req.params;

        const {
            title,
            description,
            platform,
            genre,
            tags,
            image_url
        } = req.body;

        const userId =
            req.session.userId ??
            req.session.user?.id;

        const db = await getDBConnection();

        const post = await db.get(
            `
            SELECT *
            FROM posts
            WHERE id = ?
            `,
            [id]
        );

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        if (post.user_id !== userId) {
            return res.status(403).json({
                success: false,
                message: 'Unauthorized'
            });
        }

        await db.run(
            `
            UPDATE posts
            SET
                title = ?,
                description = ?,
                platform = ?,
                genre = ?,
                tags = ?,
                image_url = ?
            WHERE id = ?
            `,
            [
                title,
                description,
                platform,
                genre,
                tags,
                image_url,
                id
            ]
        );

        return res.status(200).json({
            success: true,
            message: 'Post updated successfully'
        });

    } catch (err) {

        console.error('Update Post Error:', err);

        return res.status(500).json({
            success: false,
            message: 'Failed to update post'
        });

    }
}