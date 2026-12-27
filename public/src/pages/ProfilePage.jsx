import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import AppShell from "../components/AppShell";
import { EmptyState, LoadingState, LoadingProfileState } from "../components/Feedback";
import PageRail from "../components/PageRail";
import PostCard from "../components/PostCard";
import { formatDate, get } from "../lib/api";

const initialStats = {
  totalPosts: 0,
  totalLikesReceived: 0,
  savedPosts: 0,
  totalComments: 0,
};

const statCards = [
  ["Stories published", "totalPosts", ArticleOutlinedIcon],
  ["Likes received", "totalLikesReceived", FavoriteBorderRoundedIcon],
  ["Stories saved", "savedPosts", BookmarkBorderRoundedIcon],
  ["Comments made", "totalComments", ForumOutlinedIcon],
];

export default function ProfilePage({ dark, onToggleTheme }) {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(initialStats);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [signedOut, setSignedOut] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      get("/profile/"),
      get("/profile/stats"),
      get("/profile/posts"),
    ])
      .then(([profileData, statsData, postsData]) => {
        if (!active) return;
        if (!profileData.success) {
          setSignedOut(true);
          return;
        }
        setProfile(profileData.user);
        if (statsData.success) setStats(statsData.stats);
        setPosts(postsData.posts || []);
      })
      .catch(() => active && setSignedOut(true))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  if (signedOut) return <Navigate to="/signin" replace />;
  if (loading) {
    return (
      <AppShell title="Profile" dark={dark} onToggleTheme={onToggleTheme}>
        <LoadingProfileState />
      </AppShell>
    );
  }
  const rightRail = (
    <>
      <section className="rail-card">
        <div className="rail-heading">
          <h3>Member since</h3>
          <AutoAwesomeRoundedIcon className="rail-heading-icon" />
        </div>
        <p className="member-date">
          {formatDate(profile?.created_at) || "Welcome to the community"}
        </p>
        <p className="muted-copy">
          Thanks for making GameBlog a place for players to share.
        </p>
      </section>
      <section className="rail-callout">
        <AutoAwesomeRoundedIcon className="callout-star" />
        <h3>Write your next story</h3>
        <p>Reviews and guides are always welcome.</p>
        <Link to="/write">
          Create a post <ArrowOutwardRoundedIcon className="inline-icon" />
        </Link>
      </section>
    </>
  );

  return (
    <AppShell
      title="Profile"
      dark={dark}
      onToggleTheme={onToggleTheme}
      rightRail={rightRail}
    >
      <div className="content-wrap">
        <section className="profile-hero">
          <div className="profile-avatar-large">
            {profile?.username?.[0]?.toUpperCase() || "G"}
          </div>
          <div className="profile-hero-copy">
            <span className="eyebrow">YOUR GAMEBLOG PROFILE</span>
            <h2>{profile?.username || "Your profile"}</h2>
            <p>{profile?.email}</p>
            <span className="member-chip">
              Member since {formatDate(profile?.created_at) || "today"}
            </span>
          </div>
          <Link to="/write" className="button button-primary">
            <AddRoundedIcon className="inline-icon" /> New story
          </Link>
        </section>

        <div className="stats-grid">
          {statCards.map(([label, key, Icon]) => (
            <div className="stat-card" key={key}>
              <Icon className="stat-icon" aria-hidden="true" />
              <strong>{stats[key] || 0}</strong>
              <small>{label}</small>
            </div>
          ))}
        </div>

        <div className="section-heading profile-post-heading">
          <div>
            <span className="eyebrow">YOUR CONTRIBUTIONS</span>
            <h2>Your stories</h2>
          </div>
          <Link to="/write" className="text-link">
            Write a story <ArrowOutwardRoundedIcon className="inline-icon" />
          </Link>
        </div>

        {loading ? (
          <LoadingState />
        ) : posts.length ? (
          <div className="post-grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Your story starts here"
            detail="Share your first review, guide, or gaming thought."
          />
        )}
      </div>
    </AppShell>
  );
}
