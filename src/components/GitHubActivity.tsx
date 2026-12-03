import { useEffect, useState } from "react";
import { Github, Star, GitCommitHorizontal, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../constants";
import { Reveal, SectionHeading } from "./CyberComponents";

/* Live GitHub activity, fetched client-side from the public API.
   No token, no backend. Responses cache in sessionStorage for 10 minutes
   to stay well inside the unauthenticated rate limit. All API text renders
   through React (escaped); links are accepted only on github.com. */

const USER = "AmimulAhasunAnas";
const CACHE_KEY = "gh-activity-v1";
const CACHE_TTL = 10 * 60 * 1000;

type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
  url: string;
};

type Push = { repo: string; commits: number; at: string };

type Activity = {
  publicRepos: number;
  followers: number;
  following: number;
  repos: Repo[];
  pushes: Push[];
};

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#663399",
  Shell: "#89e051",
  Java: "#b07219",
  Go: "#00ADD8",
};

function safeGitHubUrl(url: unknown): string {
  return typeof url === "string" && url.startsWith("https://github.com/") ? url : PERSONAL_INFO.github;
}

function timeAgo(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const mins = Math.max(1, Math.round((Date.now() - then) / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  return `${Math.round(days / 30)}mo ago`;
}

async function fetchActivity(): Promise<Activity> {
  const headers = { Accept: "application/vnd.github+json" };
  const [userRes, reposRes, eventsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${USER}`, { headers }),
    fetch(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=6`, { headers }),
    fetch(`https://api.github.com/users/${USER}/events/public?per_page=20`, { headers }),
  ]);
  if (!userRes.ok || !reposRes.ok) throw new Error("github api");
  const user = await userRes.json();
  const reposJson = await reposRes.json();
  const eventsJson = eventsRes.ok ? await eventsRes.json() : [];

  const repos: Repo[] = (Array.isArray(reposJson) ? reposJson : [])
    .filter((r: { fork?: boolean }) => !r.fork)
    .slice(0, 6)
    .map((r: Record<string, unknown>) => ({
      name: String(r.name ?? ""),
      description: typeof r.description === "string" ? r.description : null,
      language: typeof r.language === "string" ? r.language : null,
      stars: typeof r.stargazers_count === "number" ? r.stargazers_count : 0,
      updatedAt: String(r.updated_at ?? ""),
      url: safeGitHubUrl(r.html_url),
    }));

  const pushes: Push[] = [];
  if (Array.isArray(eventsJson)) {
    for (const ev of eventsJson) {
      if (ev?.type !== "PushEvent") continue;
      const commits = Array.isArray(ev.payload?.commits) ? ev.payload.commits.length : 0;
      pushes.push({
        repo: String(ev.repo?.name ?? "").replace(`${USER}/`, ""),
        commits,
        at: String(ev.created_at ?? ""),
      });
      if (pushes.length >= 5) break;
    }
  }

  return {
    publicRepos: typeof user.public_repos === "number" ? user.public_repos : 0,
    followers: typeof user.followers === "number" ? user.followers : 0,
    following: typeof user.following === "number" ? user.following : 0,
    repos,
    pushes,
  };
}

export default function GitHubActivity() {
  const [data, setData] = useState<Activity | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as { at: number; data: Activity };
        if (Date.now() - parsed.at < CACHE_TTL) {
          setData(parsed.data);
          return;
        }
      }
    } catch {
      /* cache is optional */
    }
    fetchActivity()
      .then((activity) => {
        if (cancelled) return;
        setData(activity);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: activity }));
        } catch {
          /* cache is optional */
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="activity" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHeading
        scene="05"
        title="Live activity"
        blurb="Pulled from GitHub as you read this. Repositories, pushes, the current state of the work."
      />

      {failed ? (
        <Reveal>
          <div className="vesper-row">
            <p className="text-sm text-fg-2">
              GitHub activity is unreachable right now.{" "}
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-accent underline-offset-4 hover:underline">
                Open the profile directly
              </a>
              .
            </p>
          </div>
        </Reveal>
      ) : !data ? (
        <div aria-hidden className="space-y-4">
          <div className="h-16 animate-pulse rounded bg-card-2" />
          <div className="h-24 animate-pulse rounded bg-card-2" />
          <div className="h-24 animate-pulse rounded bg-card-2" />
        </div>
      ) : (
        <>
          <Reveal>
            <div className="stat-strip grid gap-6 sm:grid-cols-3">
              {[
                [String(data.publicRepos), "Public repositories"],
                [String(data.followers), "Followers"],
                [String(data.following), "Following"],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col gap-2">
                  <span className="font-display text-5xl font-medium tabular-nums text-fg">{value}</span>
                  <span className="text-sm text-fg-2">{label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-5 lg:gap-14">
            <Reveal className="lg:col-span-3">
              <p className="micro-labels mb-2">[ Latest repositories ]</p>
              <div>
                {data.repos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="vesper-row group block"
                  >
                    <span className="flex items-center gap-2 font-display text-xl font-medium text-fg">
                      {repo.name}
                      <ArrowUpRight className="h-4 w-4 text-fg-3 transition-colors group-hover:text-accent" aria-hidden />
                    </span>
                    {repo.description ? (
                      <span className="mt-1.5 block text-sm leading-relaxed text-fg-2">{repo.description}</span>
                    ) : null}
                    <span className="mt-3 flex flex-wrap items-center gap-4 text-xs text-fg-3">
                      {repo.language ? (
                        <span className="flex items-center gap-1.5">
                          <span
                            className="inline-block h-2.5 w-2.5 rounded-full"
                            style={{ background: LANG_COLORS[repo.language] ?? "#8a8a8a" }}
                            aria-hidden
                          />
                          {repo.language}
                        </span>
                      ) : null}
                      <span className="flex items-center gap-1 tabular-nums">
                        <Star className="h-3.5 w-3.5" aria-hidden /> {repo.stars}
                      </span>
                      <span className="font-mono tabular-nums">updated {timeAgo(repo.updatedAt)}</span>
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-2">
              <p className="micro-labels mb-2">[ Recent pushes ]</p>
              <div>
                {data.pushes.length === 0 ? (
                  <p className="vesper-row text-sm text-fg-2">No public pushes in the recent window.</p>
                ) : (
                  data.pushes.map((push, i) => (
                    <div key={`${push.repo}-${push.at}-${i}`} className="vesper-row">
                      <p className="flex items-center gap-2 text-sm font-medium text-fg">
                        <GitCommitHorizontal className="h-4 w-4 text-fg-3" aria-hidden />
                        {push.repo}
                      </p>
                      <p className="mt-1.5 text-xs text-fg-3">
                        <span className="tabular-nums">{push.commits} commit{push.commits === 1 ? "" : "s"}</span>
                        {" · "}
                        <span className="font-mono tabular-nums">{timeAgo(push.at)}</span>
                      </p>
                    </div>
                  ))
                )}
              </div>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="btn-outline mt-6"
              >
                <Github className="h-4 w-4" aria-hidden />
                Full profile
              </a>
            </Reveal>
          </div>
        </>
      )}
    </section>
  );
}
