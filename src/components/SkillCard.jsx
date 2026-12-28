import { Tags } from "./Shared";
export default function SkillCard({ title, items }) {
  return (
    <article className="panel">
      <h3>{title}</h3>
      <Tags items={items} />
    </article>
  );
}
