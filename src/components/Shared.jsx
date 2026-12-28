import { ArrowUpRight } from "lucide-react";
import { socials } from "../data/portfolio";
export function Socials() {
  return (
    <div className="links">
      {Object.entries(socials).map(
        ([name, url]) =>
          url && (
            <a key={name} href={url} target="_blank" rel="noreferrer">
              {name}
              <ArrowUpRight size={15} />
            </a>
          ),
      )}
    </div>
  );
}
export function Tags({ items = [] }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
