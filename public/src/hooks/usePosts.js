import { useEffect, useState } from "react";
import { get } from "../lib/api";

export function usePosts(path, query = "") {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    get(`${path}${query ? `?${query}` : ""}`)
      .then((data) => {
        if (active) setPosts(data.posts || data.savedPosts || []);
      })
      .catch(() => active && setPosts([]))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [path, query]);

  return { posts, loading };
}
