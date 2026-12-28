import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { profile, labels } from "../data/portfolio";
export default function Navbar({ ids }) {
  const [open, set] = useState(false),
    [active, mark] = useState("home"),
    button = useRef();
  useEffect(() => {
    function update() {
      mark(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 3
          ? ids.at(-1)
          : ids
              .filter(
                (id) =>
                  document.getElementById(id).getBoundingClientRect().top <=
                  125,
              )
              .at(-1) || "home",
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, [ids]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          button.current.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <div className="wrap flex items-center gap-3 h-[74px]">
        <a href="#home" target="_self" className="brand mr-auto" onClick={() => set(false)}>
          {profile.name.split(" ")[0]}
          <span>.</span>
        </a>
        <ThemeToggle />
        <button
          className="square mobile"
          ref={button}
          aria-label="Navigation menu"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? "expanded" : ""}>
          {ids.map((id) => (
            <a
              key={id}
              href={"#" + id}
              target="_self"
              aria-current={id === active ? "location" : undefined}
              onClick={() => set(false)}
            >
              {labels[id]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
