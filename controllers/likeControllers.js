import { getDBConnection } from "../database/db.js";

export async function toggleLike(req, res) {
  try {
    const { postId } = req.body;
    if (!postId) {
      return res
        .status(400)
        .json({ sucess: false, message: "Post ID is required" });
    }
    const userId = req.session.userId ?? req.session.user?.id;

    const db = await getDBConnection();
    const existingLike = await db.get(
      `
            SELECT *
            FROM likes
            WHERE user_id = ?
            AND post_id = ?
            `,
      [userId, postId],
    );
    if (existingLike) {
      await db.run(`DELETE FROM likes WHERE user_id = ? AND post_id = ?`, [
        userId,
        postId,
      ]);
      return res.status(200).json({ success: true, message: "Post unliked" });
    }
    await db.run(`INSERT INTO likes (user_id, post_id) VALUES (?, ?)`, [
      userId,
      postId,
    ]);
    return res.status(200).json({ success: true, message: "Post liked" });
  } catch (err) {
    console.error(`Toggle like error`, err);
    return res
      .status(500)
      .json({ success: false, message: "Failed to toggle like" });
  }
}

export async function getPostLikes(req, res) {
  try {
    const { postId } = req.params;
    const db = await getDBConnection();
    const result = await db.get(
      `
            SELECT COUNT(*) AS totalLikes
            FROM likes
            WHERE post_id = ?
            `,
      [postId],
    );
    return res
      .status(200)
      .json({ success: true, totalLikes: result.totalLikes });
  } catch (err) {
    console.error(`Get post likes error`, err);
    return res
      .status(500)
      .json({ success: false, message: "Failed to get post likes" });
  }
}

export async function getPostInteractionState(req, res) {
  try {
    const { postId } = req.params;
    const userId = req.session.userId ?? req.session.user?.id;
    const db = await getDBConnection();

    const [like, savedPost] = await Promise.all([
      db.get(`SELECT 1 FROM likes WHERE user_id = ? AND post_id = ?`, [
        userId,
        postId,
      ]),
      db.get(`SELECT 1 FROM saved_posts WHERE user_id = ? AND post_id = ?`, [
        userId,
        postId,
      ]),
    ]);

    return res.status(200).json({
      success: true,
      liked: Boolean(like),
      saved: Boolean(savedPost),
    });
  } catch (err) {
    console.error("Get post interaction state error", err);
    return res
      .status(500)
      .json({
        success: false,
        message: "Failed to get post interaction state",
      });
  }
}
