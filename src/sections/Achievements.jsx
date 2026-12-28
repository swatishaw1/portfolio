import { ArrowUpRight } from "lucide-react";
import { achievements, certifications } from "../data/portfolio";
export default function Achievements() {
  return [...achievements, ...certifications].map((a) => (
    <div className="row justify-between flex-wrap" key={a.title}>
      <strong>
        {a.url ? (
          <a href={a.url}>
            {a.title} <ArrowUpRight />
          </a>
        ) : (
          a.title
        )}
      </strong>
      {a.issuer}
    </div>
  ));
}
