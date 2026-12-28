import { useState } from "react";
export function useTheme() {
  const root = document.documentElement;
  const [dark, setDark] = useState(root.dataset.theme === "dark");
  return [
    dark,
    () => {
      const theme = dark ? "light" : "dark";
      root.dataset.theme = theme;
      setDark(!dark);
      try {
        localStorage.setItem("theme", theme);
      } catch {}
    },
  ];
}
