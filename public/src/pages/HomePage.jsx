import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import SportsEsportsRoundedIcon from "@mui/icons-material/SportsEsportsRounded";
import AppShell from "../components/AppShell";
import { EmptyState, LoadingState } from "../components/Feedback";
import PageRail from "../components/PageRail";
import PostCard from "../components/PostCard";
import { usePosts } from "../hooks/usePosts";
import { shortText } from "../lib/api";

const platforms = ["PS5", "Xbox", "Nintendo", "PC", "Mobile"];

export default function HomePage({ dark, onToggleTheme }) {
  const { posts, loading, error } = usePosts("/posts");
  const [platform, setPlatform] = useState("");
  const [search, setSearch] = useState("");
  const filteredPosts = useMemo(
    () =>
      posts.filter((post) => {
        const matchesPlatform =
          !platform ||
          post.platform?.trim().toLowerCase() === platform.toLowerCase();
        const content = `${post.title} ${post.description} ${post.tags}`;
        return (
          matchesPlatform &&
          content.toLowerCase().includes(search.toLowerCase())
        );
      }),
    [posts, platform, search],
  );
  const featuredPost = filteredPosts[0];

  return (
    <AppShell
      title="Good to see you, gamer"
      dark={dark}
      onToggleTheme={onToggleTheme}
      className="home-shell"
      rightRail={<PageRail posts={posts} />}
    >
      <div className="content-wrap home-content">
        <section className="hero-banner">
          <div className="hero-copy">
            <span className="hero-pill">
              <span className="hero-pulse" /> YOUR GAMING COMMUNITY
            </span>
            <h2>
              Stories from the
              <br />
              <span>world of games.</span>
            </h2>
            <p>
              Discover reviews, guides, and perspectives from players who love
              games as much as you do.
            </p>
            <Link to="/posts" className="button button-primary">
              Explore all stories{" "}
              <ArrowOutwardRoundedIcon className="inline-icon" />
            </Link>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-controller">
              <SportsEsportsRoundedIcon aria-hidden="true" />
            </div>
            <div className="hero-art-label">
              <span>FEATURED</span>
              <strong>PLAY. READ. REPEAT.</strong>
            </div>
          </div>
          <div className="hero-glow" />
        </section>

        <div className="section-heading">
          <div>
            <span className="eyebrow">THE LATEST</span>
            <h2>Fresh from the community</h2>
          </div>
          <Link to="/posts" className="text-link">
            View all posts <ArrowOutwardRoundedIcon className="inline-icon" />
          </Link>
        </div>

        <div className="feed-toolbar">
          <label className="search-field">
            <SearchRoundedIcon aria-hidden="true" />
            <input
              aria-label="Search posts"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search stories, games, tags..."
            />
          </label>
          <div className="filter-scroll">
            <button
              className={`filter-chip ${!platform ? "selected" : ""}`}
              onClick={() => setPlatform("")}
            >
              All stories
            </button>
            {platforms.map((item) => (
              <button
                key={item}
                className={`filter-chip ${platform === item ? "selected" : ""}`}
                onClick={() => setPlatform(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <LoadingState />
        ) : error ? (
          <EmptyState title="Couldn’t load stories" detail={error} />
        ) : filteredPosts.length === 0 ? (
          <EmptyState
            title="No stories yet"
            detail="Create the first story or change your filters."
          />
        ) : (
          <>
            <Link to={`/post/${featuredPost.id}`} className="featured-story">
              <img
                src={
                  featuredPost.image_url ||
                  "https://placehold.co/1000x650/15132b/8b5cf6?text=Featured+Story"
                }
                alt={featuredPost.title}
              />
              <div className="featured-shade" />
              <div className="featured-copy">
                <div className="post-tags">
                  <span>{featuredPost.platform}</span>
                  <span>{featuredPost.genre}</span>
                </div>
                <span className="featured-label">EDITOR'S SPOTLIGHT</span>
                <h2>{featuredPost.title}</h2>
                <p>{shortText(featuredPost.description, 190)}</p>
                <span className="featured-read">
                  Read featured story{" "}
                  <ArrowOutwardRoundedIcon className="inline-icon" />
                </span>
              </div>
            </Link>
            <div className="post-grid">
              {filteredPosts.slice(1).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
