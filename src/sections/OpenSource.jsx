import { useState, useEffect } from "react";
import {
  GitPullRequest,
  GitMerge,
  GitPullRequestClosed,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import { openSource } from "../data/portfolio";

function ContributionCard({ org }) {
  const [pulls, setPulls] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const query = `repo:${org.repo} is:pr author:${org.username}`;

  const githubUrl =
    `https://github.com/${org.repo}/pulls?q=${encodeURIComponent(query)}`;

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPRs() {
      try {
        const response = await fetch(
          `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&sort=created&order=desc&per_page=100`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch PRs");
        }

        const data = await response.json();

        setPulls(data.items);
        setCount(data.total_count);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPRs();

    return () => controller.abort();
  }, [query]);

  return (
    <details className="panel group">
      <summary className="flex items-center justify-between gap-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden">

        <div className="flex items-center gap-3">
          <GitPullRequest className="accent shrink-0" />

          <h3 className="!mb-0">
            {org.name}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <small className="whitespace-nowrap">
            {loading
              ? "Loading..."
              : error
              ? "GitHub"
              : `${count} PRs`}
          </small>

          <ChevronDown
            size={20}
            className="transition-transform duration-300 group-open:rotate-180"
          />
        </div>

      </summary>

      <div className="mt-5">
        {loading && <p>Fetching contributions...</p>}

        {error && (
          <p>Unable to load contributions right now.</p>
        )}

        {pulls.map((pr) => {
          const merged = Boolean(pr.pull_request?.merged_at);
          const open = pr.state === "open";

          const Icon = merged
            ? GitMerge
            : open
            ? GitPullRequest
            : GitPullRequestClosed;

          const color = merged
            ? "text-purple-500"
            : open
            ? "text-green-500"
            : "text-red-500";

          return (
            <a
              key={pr.id}
              href={pr.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="row"
            >
              <Icon
                size={18}
                className={`${color} shrink-0`}
              />

              <span>
                #{pr.number} · {pr.title}
              </span>

              <span className={`ml-auto text-xs ${color}`}>
                {merged ? "Merged" : open ? "Open" : "Closed"}
              </span>

              <ArrowUpRight size={16} />
            </a>
          );
        })}

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="accent mt-4 text-sm"
        >
          View all contributions
          <ArrowUpRight size={16} />
        </a>
      </div>
    </details>
  );
}

export default function OpenSource() {
  return (
    <div className="flex flex-col gap-4">
      {openSource.map((org) => (
        <ContributionCard key={org.repo} org={org} />
      ))}
    </div>
  );
}