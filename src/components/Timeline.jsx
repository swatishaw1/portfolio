import { Tags } from "./Shared";
export default function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((i) => (
        <article key={i.company || i.school}>
          <small>{i.date}</small>
          <div>
            <h3>{i.company || i.degree}</h3>
            <strong>{i.role || i.school}</strong>{" "}
            {i.grade && <span> · {i.grade}</span>}
            {i.product && (
              <p>
                {i.product} · {i.location}
              </p>
            )}
            {i.details && (
              <ul>
                {i.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
            <Tags items={i.technologies} />
          </div>
        </article>
      ))}
    </div>
  );
}
