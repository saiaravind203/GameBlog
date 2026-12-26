import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AppShell from "../components/AppShell";
import { EmptyState, LoadingState } from "../components/Feedback";
import PageRail from "../components/PageRail";
import PostCard from "../components/PostCard";
import { usePosts } from "../hooks/usePosts";

const platforms = ["PS5", "Xbox", "Nintendo", "PC", "Mobile"];
const genres = ["Action", "RPG", "Adventure", "Shooter", "Open World"];

export default function AllPostsPage({ dark, onToggleTheme }) {
  const [searchParams] = useSearchParams();
  const [platform, setPlatform] = useState(searchParams.get("platform") || "");
  const [genre, setGenre] = useState("");
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [sort, setSort] = useState("latest");

  useEffect(() => {
    setPlatform(searchParams.get("platform") || "");
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  const query = new URLSearchParams();
  if (platform) query.set("platform", platform);
  if (genre) query.set("genre", genre);
  if (search) query.set("search", search);

  const { posts, loading, error } = usePosts("/posts", query.toString());
  const sortedPosts = useMemo(
    () =>
      [...posts].sort((a, b) => {
        if (sort === "title") return a.title.localeCompare(b.title);
        const dateDifference = new Date(a.created_at) - new Date(b.created_at);
        return sort === "oldest" ? dateDifference : -dateDifference;
      }),
    [posts, sort],
  );

  return (
    <AppShell
      title="All Posts"
      dark={dark}
      onToggleTheme={onToggleTheme}
      rightRail={<PageRail posts={posts} />}
    >
      <div className="content-wrap">
        <section className="page-intro">
          <span className="eyebrow">BROWSE THE LIBRARY</span>
          <h2>
            All stories, <span>one place.</span>
          </h2>
          <p>Reviews, walkthroughs, gaming news and community perspectives.</p>
        </section>

        <label className="browse-search search-field">
          <SearchRoundedIcon aria-hidden="true" />
          <input
            aria-label="Search posts"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search games, reviews, guides..."
          />
        </label>

        <section className="filter-panel">
          <FilterRow
            label="Platform"
            options={platforms}
            value={platform}
            onChange={setPlatform}
          />
          <FilterRow
            label="Genre"
            options={genres}
            value={genre}
            onChange={setGenre}
          />
        </section>

        <div className="results-toolbar">
          <div>
            <span className="eyebrow">YOUR NEXT READ</span>
            <h2>
              {loading
                ? "Loading stories…"
                : `${posts.length} ${posts.length === 1 ? "story" : "stories"} found`}
            </h2>
          </div>
          <select
            className="sort-select"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort posts"
          >
            <option value="latest">Latest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title A–Z</option>
          </select>
        </div>

        {loading ? (
          <LoadingState />
        ) : error ? (
          <EmptyState title="Couldn’t load stories" detail={error} />
        ) : sortedPosts.length > 0 ? (
          <div className="post-grid">
            {sortedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </div>
    </AppShell>
  );
}

function FilterRow({ label, options, value, onChange }) {
  return (
    <div className="filter-row">
      <strong>{label}</strong>
      <div className="filter-scroll">
        <button
          className={`filter-chip ${!value ? "selected" : ""}`}
          onClick={() => onChange("")}
        >
          All
        </button>
        {options.map((option) => (
          <button
            key={option}
            className={`filter-chip ${value === option ? "selected" : ""}`}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
