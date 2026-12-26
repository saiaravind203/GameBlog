import { Link } from "react-router-dom";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { useProfile } from "../hooks/useProfile";
import { shortText } from "../lib/api";

export default function PageRail({ posts = [], children }) {
  const profile = useProfile();
  const tags = [
    ...new Set(
      posts.flatMap((post) =>
        (post.tags || "")
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      ),
    ),
  ].slice(0, 8);
  const popular = [...posts]
    .sort((a, b) => (b.comment_count || 0) - (a.comment_count || 0))
    .slice(0, 3);

  return (
    <>
      <section className="rail-card profile-rail">
        <div className="profile-rail-top">
          <div className="rail-avatar">
            {profile?.username?.[0]?.toUpperCase() || "G"}
          </div>
          <span className="online-dot" />
        </div>
        <div className="rail-profile-name">
          {profile?.username || "Welcome, gamer"}
        </div>
        <div className="rail-profile-email">
          {profile?.email || "Sign in to personalize your feed"}
        </div>
        <Link to={profile ? "/profile" : "/signin"} className="rail-link">
          {profile ? "View profile" : "Sign in"}{" "}
          <ArrowOutwardRoundedIcon className="inline-icon" />
        </Link>
      </section>

      {tags.length > 0 && (
        <section className="rail-card tags-rail">
          <div className="rail-heading">
            <h3>Popular tags</h3>
            <AutoAwesomeRoundedIcon className="rail-heading-icon" />
          </div>
          <div className="rail-tags">
            {tags.map((tag) => (
              <Link key={tag} to={`/posts?search=${encodeURIComponent(tag)}`}>
                #{tag}
              </Link>
            ))}
          </div>
        </section>
      )}

      {popular.length > 0 && (
        <section className="rail-card community-rail">
          <div className="rail-heading">
            <h3>Community picks</h3>
            <ArrowOutwardRoundedIcon className="rail-heading-icon" />
          </div>
          <div className="rail-picks">
            {popular.map((post, index) => (
              <Link key={post.id} to={`/post/${post.id}`} className="rail-pick">
                <span className="pick-number">0{index + 1}</span>
                <span>
                  <strong>{shortText(post.title, 48)}</strong>
                  <small>
                    {post.platform} · {post.username}
                  </small>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {children || (
        <section className="rail-callout">
          <AutoAwesomeRoundedIcon className="callout-star" />
          <h3>Have a story to tell?</h3>
          <p>Share your latest review or guide with the community.</p>
          <Link to="/write">
            Create a post <ArrowOutwardRoundedIcon className="inline-icon" />
          </Link>
        </section>
      )}
    </>
  );
}
