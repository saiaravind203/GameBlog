import { Link } from "react-router-dom";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";

export default function PostCard({ post, compact = false }) {
  const postPath = `/post/${post.id}`;
  const initial = post.username?.slice(0, 1).toUpperCase() || "G";

  return (
    <article className={`post-card ${compact ? "post-card-compact" : ""}`}>
      <Link to={postPath} className="post-image-link">
        <img
          className="post-image"
          src={
            post.image_url ||
            "https://placehold.co/900x600/15132b/8b5cf6?text=GameBlog"
          }
          alt={post.title}
        />
      </Link>
      <div className="post-card-body">
        <div className="post-tags">
          <span>{post.platform}</span>
          <span>{post.genre}</span>
        </div>
        <Link to={postPath} className="post-title">
          {post.title}
        </Link>
        <p className="post-description">{post.description}</p>
        <div className="post-card-footer">
          <span className="byline">
            <span className="tiny-avatar">{initial}</span>
            {post.username || "GameBlog user"}
          </span>
          <Link to={postPath} className="read-link">
            Read story <ArrowOutwardRoundedIcon className="inline-icon" />
          </Link>
        </div>
      </div>
    </article>
  );
}
