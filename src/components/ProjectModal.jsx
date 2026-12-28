import { useRef, useEffect } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { Tags } from "./Shared";
export function ProjectLinks({ p }) {
  return (
    <>
      {p.github && (
        <a href={p.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight />
        </a>
      )}
      {p.liveDemo && (
        <a target="_blank" rel="noreferrer" href={p.liveDemo}>
          Demo <ArrowUpRight />
        </a>
      )}
    </>
  );
}
export default function ProjectModal({ p, close }) {
  const ref = useRef();
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      <article className="panel">
        <button
          className="square float-right"
          aria-label="Close details"
          onClick={() => ref.current.close()}
        >
          <X />
        </button>
        <h3 id="project-title">{p.title}</h3>
        <p>{p.description}</p>
        {p.challenge && (
          <>
            <h4>Engineering challenge</h4>
            <p>{p.challenge}</p>
          </>
        )}
        <ul>
          {p.features?.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <Tags items={p.technologies} />
        <div className="links">
          <ProjectLinks p={p} />
        </div>
      </article>
    </dialog>
  );
}
