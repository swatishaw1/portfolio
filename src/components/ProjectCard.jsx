import { useState } from "react";
import {
  CodeXml,
  LockKeyhole,
  Image,
  Mail,
  Network,
  ArrowRight,
} from "lucide-react";
import ProjectModal, { ProjectLinks } from "./ProjectModal";
import { Tags } from "./Shared";
function Diagram() {
  return (
    <div
      className="diagram"
      role="img"
      aria-label="HTTP requests pass through the load balancer to four backend servers"
    >
      <div>HTTP</div>
      <ArrowRight />
      <div>
        <Network />
        Proxy
      </div>
      <svg viewBox="0 0 48 144" width="48" height="144">
        <path
          d="M0 72H23V12H48M23 52H48M23 72V132H48M23 92H48"
          stroke="currentColor"
          fill="none"
        />
      </svg>
      <div>
        {[1, 2, 3, 4].map((i) => (
          <div key={i}>Server 0{i}</div>
        ))}
      </div>
    </div>
  );
}
export default function ProjectCard({ p }) {
  const [open, set] = useState(false),
    Icon = { lock: LockKeyhole, image: Image, mail: Mail }[p.icon] || CodeXml;
  return (
    <article className={"panel card " + (p.featured ? "featured" : "")}>
      <div className="flex flex-col items-start">
        {p.featured ? (
          <small>Featured project</small>
        ) : (
          <Icon className="accent mb-5" />
        )}
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        {p.metrics && <strong className="mb-4">{p.metrics.join(" · ")}</strong>}
        <Tags items={p.technologies} />
        <div className="links">
          <button onClick={() => set(true)}>
            Details <ArrowRight />
          </button>
          <ProjectLinks p={p} />
        </div>
      </div>
      {p.image ? (
        <img loading="lazy" src={p.image} alt={p.title} />
      ) : p.diagram ? (
        <Diagram />
      ) : p.featured ? (
        <CodeXml className="accent m-auto" size={80} />
      ) : null}
      {open && <ProjectModal p={p} close={() => set(false)} />}
    </article>
  );
}
