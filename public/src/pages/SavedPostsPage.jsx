import { useState } from "react";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import AppShell from "../components/AppShell";
import { EmptyState, LoadingState } from "../components/Feedback";
import PageRail from "../components/PageRail";
import PostCard from "../components/PostCard";
import { usePosts } from "../hooks/usePosts";

export default function SavedPostsPage({ dark, onToggleTheme }) {
  const { posts, loading } = usePosts("/saved-posts");
  const [search, setSearch] = useState("");
  const visiblePosts = posts.filter((post) =>
    `${post.title} ${post.description}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <AppShell
      title="Saved Posts"
      dark={dark}
      onToggleTheme={onToggleTheme}
      rightRail={<PageRail posts={posts} />}
    >
      <div className="content-wrap">
        <section className="page-intro">
          <span className="eyebrow">YOUR PERSONAL COLLECTION</span>
          <h2>
            Saved <span>for later.</span>
          </h2>
          <p>All the stories you want to come back to, in one place.</p>
        </section>

        <div className="saved-summary">
          <div>
            <span className="summary-icon">
              <BookmarkBorderRoundedIcon />
            </span>
            <span>
              <strong>{posts.length}</strong>
              <small>saved stories</small>
            </span>
          </div>
          <label className="search-field">
            <SearchRoundedIcon aria-hidden="true" />
            <input
              aria-label="Search saved posts"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Find a saved story..."
            />
          </label>
        </div>

        {loading ? (
          <LoadingState />
        ) : visiblePosts.length > 0 ? (
          <div className="post-grid">
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Your reading list is empty"
            detail="Save stories you like and they will show up here."
          />
        )}
      </div>
    </AppShell>
  );
}
