import { useEffect, useState } from "react";
import { get } from "../lib/api";

export function useProfile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    get("/profile/")
      .then((data) => data.success && setProfile(data.user))
      .catch(() => {});
  }, []);

  return profile;
}
