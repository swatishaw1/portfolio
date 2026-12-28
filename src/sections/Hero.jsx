import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  CodeXml,
  Database,
} from "lucide-react";

import { profile as p, projects } from "../data/portfolio";
import { Socials } from "../components/Shared";

export default function Hero() {
  return (
    <section id="home" className="wrap hero">
      <div>
        {p.availableForWork && (
          <p className="status">
            <i />
            {p.availability}
          </p>
        )}

        <h1>{p.name}</h1>

        <h2>
          {p.role} <b>/</b> {p.specialty}
        </h2>

        <p className="intro">{p.description}</p>

        <div className="actions">
          {projects.length > 0 && (
            <a
              className="btn primary"
              href="#projects"
              target="_self"
            >
              View Projects <ArrowDown />
            </a>
          )}

          {p.resume && (
            <a
              className="btn"
              href={p.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume <ArrowUpRight />
            </a>
          )}
        </div>

        <Socials />
      </div>

      <div className="portrait">
        <div className="orbit">
          {p.image ? (
            <img
              fetchPriority="high"
              src={p.image}
              alt={p.name}
            />
          ) : (
            <CodeXml size={90} />
          )}

          <span>
            <CodeXml />
          </span>

          <span>
            <Database />
          </span>
        </div>

        <div className="location">
          <MapPin size={15} />
          {p.location}
        </div>
      </div>
    </section>
  );
}
