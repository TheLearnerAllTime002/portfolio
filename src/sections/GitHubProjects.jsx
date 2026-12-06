import { useEffect, useState } from "react";
import { myProjects } from "../constants";

const GITHUB_USERNAME = "TheLearnerAllTime002";
const PORTFOLIO_TOPIC = "portfolio";

const curatedRepositories = new Set(
  myProjects
    .map((project) => project.href?.match(/github\.com\/TheLearnerAllTime002\/([^/?#]+)/i)?.[1])
    .filter(Boolean)
    .map((name) => name.toLowerCase()),
);

const safeExternalHref = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
};

const GitHubProjects = () => {
  const [repositories, setRepositories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadRepositories = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=updated&per_page=100`,
          {
            headers: { Accept: "application/vnd.github+json" },
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error(`GitHub returned HTTP ${response.status}.`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("GitHub returned an unexpected repository list.");
        }

        const taggedRepositories = data.filter((repository) =>
          !repository.fork
          && !repository.archived
          && Array.isArray(repository.topics)
          && repository.topics.includes(PORTFOLIO_TOPIC)
          && !curatedRepositories.has(repository.name.toLowerCase())
          && safeExternalHref(repository.html_url),
        );

        setRepositories(taggedRepositories);
        setStatus("success");
      } catch (error) {
        if (error.name === "AbortError") return;
        setErrorMessage(error instanceof Error ? error.message : "An unknown error occurred.");
        setStatus("error");
      }
    };

    loadRepositories();
    return () => controller.abort();
  }, []);

  return (
    <section className="c-space section-spacing" id="github-projects">
      <h2 className="text-heading">More Open-Source Projects</h2>
      <p className="mt-3 max-w-2xl text-neutral-400">
        This list loads public repositories tagged with <code>portfolio</code> on GitHub.
        Add that topic to a repository to include it here.
      </p>

      {status === "loading" && (
        <p className="mt-8 text-neutral-400" role="status">Loading tagged GitHub repositories…</p>
      )}

      {status === "error" && (
        <p className="mt-8 text-neutral-400" role="status">
          GitHub repositories could not be loaded right now: {errorMessage} You can still browse{" "}
          <a
            className="text-aqua underline underline-offset-4"
            href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
          >
            all repositories on GitHub
          </a>.
        </p>
      )}

      {status === "success" && repositories.length === 0 && (
        <p className="mt-8 text-neutral-400">
          No additional repositories are tagged yet. Add the <code>portfolio</code> topic to a
          public repository and it will appear here the next time this page loads.
        </p>
      )}

      {repositories.length > 0 && (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {repositories.map((repository) => {
            const repoUrl = safeExternalHref(repository.html_url);
            const demoUrl = safeExternalHref(repository.homepage);
            const topics = repository.topics.filter((topic) => topic !== PORTFOLIO_TOPIC).slice(0, 4);

            return (
              <article
                key={repository.id}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-storm/70 to-indigo/60 p-6"
              >
                <h3 className="text-xl font-semibold text-white">{repository.name}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-neutral-300">
                  {repository.description || "No description provided."}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-neutral-300">
                  {repository.language && (
                    <span className="rounded-full bg-white/10 px-3 py-1">{repository.language}</span>
                  )}
                  {topics.map((topic) => (
                    <span className="rounded-full bg-white/10 px-3 py-1" key={topic}>{topic}</span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {repoUrl && (
                    <a
                      className="rounded-full border border-white/20 px-4 py-2 text-sm text-white transition hover:border-aqua/60"
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View repository
                    </a>
                  )}
                  {demoUrl && (
                    <a
                      className="rounded-full border border-aqua/40 bg-aqua/10 px-4 py-2 text-sm text-white transition hover:bg-aqua/20"
                      href={demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default GitHubProjects;
