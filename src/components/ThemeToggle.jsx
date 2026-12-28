import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
export default function ThemeToggle() {
  const [dark, toggle] = useTheme();
  return (
    <button
      className="square"
      onClick={toggle}
      aria-label={"Switch to " + (dark ? "light" : "dark") + " mode"}
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}
