import { useEffect, useState } from "react";

export function useTheme() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") !== "light-theme",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark-theme" : "light-theme");
  }, [dark]);

  return { dark, toggleTheme: () => setDark((value) => !value) };
}
