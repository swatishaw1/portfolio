import { ArrowUp } from "lucide-react";
import { profile } from "../data/portfolio";
export default function Footer() {
  return (
    <footer className="wrap flex justify-between py-8 text-sm">
      © {new Date().getFullYear()} {profile.name}
      <a href="#home" target="_self">
        Back to top <ArrowUp />
      </a>
    </footer>
  );
}
