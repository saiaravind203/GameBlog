import { useEffect, useState } from "react";
import { get } from "../lib/api";

export function usePosts(path, query = "") {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    get(`${path}${query ? `?${query}` : ""}`)
      .then((data) => {
        if (!active) return;
        if (!data.success) {
          setPosts([]);
          setError(data.message || "Could not load posts. Please try again.");
          return;
        }
        setPosts(data.posts || data.savedPosts || []);
      })
      .catch((requestError) => {
        if (!active) return;
        setPosts([]);
        setError(requestError.message || "Could not connect to the posts API.");
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [path, query]);

  return { posts, loading, error };
}
