import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/portfolio";
export default function Projects() {
  return (
    <div className="cards">
      {[...projects]
        .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
        .map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
    </div>
  );
}
