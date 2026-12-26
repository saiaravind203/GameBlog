import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import AppShell from "../components/AppShell";
import { EmptyState, LoadingState } from "../components/Feedback";
import { useProfile } from "../hooks/useProfile";
import { formatDate, get, send } from "../lib/api";

export default function PostPage({ dark, onToggleTheme }) {
  const { postId } = useParams();
  const navigate = useNavigate();
  const profile = useProfile();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [toast, setToast] = useState(null);
  const [likeBusy, setLikeBusy] = useState(false);
  const [saveBusy, setSaveBusy] = useState(false);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      get(`/posts/${postId}`),
      get(`/comments/post/${postId}`),
      get(`/likes/${postId}`),
      get(`/likes/state/${postId}`),
    ])
      .then(([postData, commentData, likeData, interactionData]) => {
        if (!active) return;
        if (postData.success) setPost(postData.post);
        setComments(commentData.comments || []);
        setLikes(likeData.totalLikes || 0);
        setLiked(Boolean(interactionData.liked));
        setSaved(Boolean(interactionData.saved));
      })
      .catch(() => {})
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [postId]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  function notify(message, type = "success") {
    setToast({ id: Date.now(), message, type });
  }

  async function submitComment(event) {
    event.preventDefault();
    if (!comment.trim()) return;

    setBusy(true);
    const result = await send("/comments", "POST", {
      postId,
      comment,
    }).catch(() => ({}));
    setBusy(false);

    if (!result.success) {
      setMessage(result.message || "Please sign in to comment.");
      return;
    }

    setComment("");
    setMessage("Comment added.");
    const latest = await get(`/comments/post/${postId}`).catch(() => ({}));
    setComments(latest.comments || []);
  }

  async function toggleLike() {
    if (likeBusy) return;
    setLikeBusy(true);
    const result = await send("/likes/toggle", "POST", { postId }).catch(
      () => ({}),
    );
    setLikeBusy(false);
    if (!result.success) {
      notify("Please sign in to like this story.", "info");
      return;
    }
    const isLiked = result.message === "Post liked";
    setLiked(isLiked);
    setLikes((count) => count + (isLiked ? 1 : -1));
    notify(isLiked ? "Story liked." : "Like removed.");
  }

  async function savePost() {
    if (saveBusy) return;
    setSaveBusy(true);
    const result = await send("/saved-posts/toggle", "POST", { postId }).catch(
      () => ({}),
    );
    setSaveBusy(false);
    if (!result.success) {
      notify("Please sign in to save this story.", "info");
      return;
    }
    const isSaved = Boolean(result.saved);
    setSaved(isSaved);
    notify(
      isSaved ? "Story saved to your list." : "Story removed from saved posts.",
    );
  }

  async function deletePost() {
    if (!window.confirm("Delete this post?")) return;
    const result = await send(`/posts/${postId}`, "DELETE", {}).catch(
      () => ({}),
    );
    if (result.success) navigate("/");
    else setMessage(result.message || "Unable to delete post.");
  }

  const rightRail = post ? (
    <>
      <section className="rail-card profile-rail">
        <div className="rail-heading">
          <h3>About the author</h3>
          <AutoAwesomeRoundedIcon className="rail-heading-icon" />
        </div>
        <div className="author-rail">
          <div className="rail-avatar">
            {post.username?.[0]?.toUpperCase() || "G"}
          </div>
          <div>
            <strong>{post.username}</strong>
            <small>GameBlog contributor</small>
          </div>
        </div>
      </section>
      <section className="rail-callout">
        <AutoAwesomeRoundedIcon className="callout-star" />
        <h3>Enjoying this story?</h3>
        <p>Save it for later or join the conversation.</p>
        <button onClick={savePost}>
          {saved ? "Saved story" : "Save this story"}
          {saved ? (
            <BookmarkRoundedIcon className="inline-icon interaction-active-icon" />
          ) : (
            <BookmarkBorderRoundedIcon className="inline-icon" />
          )}
        </button>
      </section>
    </>
  ) : (
    <section className="rail-card">
      <h3>Story details</h3>
      <p>Loading the story and community discussion.</p>
    </section>
  );

  if (loading) {
    return (
      <AppShell
        title="Story"
        dark={dark}
        onToggleTheme={onToggleTheme}
        rightRail={rightRail}
      >
        <div className="content-wrap">
          <LoadingState />
        </div>
      </AppShell>
    );
  }

  if (!post) {
    return (
      <AppShell title="Story" dark={dark} onToggleTheme={onToggleTheme}>
        <div className="content-wrap">
          <EmptyState
            title="Story not found"
            detail="This story may have been removed."
          />
        </div>
      </AppShell>
    );
  }

  const isOwner = profile?.id === post.user_id;

  return (
    <AppShell
      title="All Posts"
      dark={dark}
      onToggleTheme={onToggleTheme}
      rightRail={rightRail}
    >
      <div className="content-wrap article-wrap">
        <Link className="back-link" to="/posts">
          <ArrowBackRoundedIcon className="inline-icon" /> Back to all stories
        </Link>
        <article className="article">
          <div className="article-topline">
            <div className="post-tags">
              <span>{post.platform}</span>
              <span>{post.genre}</span>
            </div>
            {isOwner && (
              <div className="article-owner-actions">
                <Link
                  to={`/write?edit=${post.id}`}
                  className="button button-soft"
                >
                  Edit story
                </Link>
                <button className="button button-danger" onClick={deletePost}>
                  Delete
                </button>
              </div>
            )}
          </div>

          <h2 className="article-title">{post.title}</h2>
          <div className="article-byline">
            <div className="tiny-avatar">
              {post.username?.[0]?.toUpperCase() || "G"}
            </div>
            <strong>{post.username}</strong>
            <span>·</span>
            <span>{formatDate(post.created_at)}</span>
          </div>
          {post.image_url && (
            <img
              className="article-cover"
              src={post.image_url}
              alt={post.title}
            />
          )}
          <div className="article-prose">
            <p>{post.description}</p>
          </div>

          {post.ai_summary && (
            <section className="summary-box">
              <span className="summary-icon">
                <AutoAwesomeRoundedIcon />
              </span>
              <div>
                <span className="eyebrow">QUICK TAKE</span>
                <p>{post.ai_summary}</p>
              </div>
            </section>
          )}
          {post.tags && (
            <div className="article-tags">
              {post.tags
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean)
                .map((tag) => (
                  <Link
                    key={tag}
                    to={`/posts?search=${encodeURIComponent(tag)}`}
                  >
                    #{tag}
                  </Link>
                ))}
            </div>
          )}

          <div className="article-actions">
            <button
              className={`action-button${liked ? " is-liked" : ""}`}
              onClick={toggleLike}
              disabled={likeBusy}
              aria-pressed={liked}
            >
              {liked ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />}
              <span>{likes} likes</span>
            </button>
            <button
              className={`action-button${saved ? " is-saved" : ""}`}
              onClick={savePost}
              disabled={saveBusy}
              aria-pressed={saved}
            >
              {saved ? <BookmarkRoundedIcon /> : <BookmarkBorderRoundedIcon />}
              <span>{saved ? "Saved story" : "Save story"}</span>
            </button>
            <span className="action-spacer" />
            <span className="eyebrow">SHARE YOUR THOUGHTS BELOW</span>
          </div>
        </article>

        <section className="discussion">
          <div className="section-heading discussion-heading">
            <div>
              <span className="eyebrow">COMMUNITY</span>
              <h2>
                Conversation <span>({comments.length})</span>
              </h2>
            </div>
          </div>
          <form className="comment-composer" onSubmit={submitComment}>
            <div className="comment-avatar">
              {profile?.username?.[0]?.toUpperCase() || "G"}
            </div>
            <div className="comment-compose-body">
              <textarea
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Add to the conversation…"
                rows="3"
              />
              <div className="comment-compose-footer">
                <span>{message}</span>
                <button
                  className="button button-primary button-small"
                  disabled={busy}
                >
                  Post comment <SendRoundedIcon className="inline-icon" />
                </button>
              </div>
            </div>
          </form>
          {comments.length ? (
            <div className="comment-list">
              {comments.map((item) => (
                <article className="comment-card" key={item.id}>
                  <div className="comment-avatar">
                    {item.username?.[0]?.toUpperCase() || "G"}
                  </div>
                  <div>
                    <div className="comment-meta">
                      <strong>{item.username}</strong>
                      <span>{formatDate(item.created_at)}</span>
                    </div>
                    <p>{item.comment}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Start the conversation"
              detail="Be the first to share your thoughts on this story."
            />
          )}
        </section>
      </div>
      {toast && (
        <div className="interaction-toast" role="status" key={toast.id}>
          {toast.type === "success" ? (
            <CheckCircleRoundedIcon className="interaction-toast-icon" />
          ) : (
            <InfoOutlinedIcon className="interaction-toast-icon interaction-toast-info" />
          )}
          <span>{toast.message}</span>
          <button
            type="button"
            className="interaction-toast-close"
            aria-label="Dismiss notification"
            onClick={() => setToast(null)}
          >
            <CloseRoundedIcon />
          </button>
        </div>
      )}
    </AppShell>
  );
}
