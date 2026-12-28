import SkillCard from "../components/SkillCard";
import { skills } from "../data/portfolio";
export default function Skills() {
  return (
    <div className="cards">
      {Object.entries(skills).map(
        ([k, v]) => v.length > 0 && <SkillCard title={k} items={v} key={k} />,
      )}
    </div>
  );
}
