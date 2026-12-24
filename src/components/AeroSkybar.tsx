import * as React from "react";
import { ArrowUpRight } from "lucide-react";

interface LatestRepoInfo {
  name: string;
  pushedAt: string;
  url: string;
}

interface CachedRepoEntry {
  savedAt: number;
  data: LatestRepoInfo;
}

const CACHE_KEY = "aero_gh_latest_v2";
const CACHE_TTL_MS = 60 * 1000;

const SITE_PUSH: LatestRepoInfo = {
  name: "RazerRATUAL.github.io",
  pushedAt: __SITE_PUSHED_AT__,
  url: "https://github.com/RazerRATUAL",
};

function pickNewer(a: LatestRepoInfo, b: LatestRepoInfo): LatestRepoInfo {
  const ta = Date.parse(a.pushedAt);
  const tb = Date.parse(b.pushedAt);
  if (!Number.isFinite(tb)) return a;
  if (!Number.isFinite(ta)) return b;
  return tb > ta ? b : a;
}

function formatRelativeTime(iso: string): string {
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return "recently";
  const diffMin = Math.floor((Date.now() - ts) / 60000);
  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d ago`;
}

export function AeroSkybar() {
  const [, setTick] = React.useState(0);
  const [latest, setLatest] = React.useState<LatestRepoInfo>(() => {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedRepoEntry;
        if (Date.now() - parsed.savedAt < CACHE_TTL_MS) {
          return pickNewer(SITE_PUSH, parsed.data);
        }
      }
    } catch {
      // Ignore storage errors
    }
    return SITE_PUSH;
  });

  React.useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 60000);
    return () => window.clearInterval(id);
  }, []);

  React.useEffect(() => {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedRepoEntry;
        if (Date.now() - parsed.savedAt < CACHE_TTL_MS) {
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }

    const ctrl = new AbortController();

    fetch("https://api.github.com/users/RazerRATUAL/repos?sort=pushed&per_page=4", {
      signal: ctrl.signal,
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((repos: Array<{ name: string; pushed_at: string; html_url: string; fork?: boolean }> | null) => {
        if (!Array.isArray(repos) || repos.length === 0) return;
        const pick = repos.find((r) => !r.fork) ?? repos[0];
        const publicInfo: LatestRepoInfo = {
          name: pick.name,
          pushedAt: pick.pushed_at,
          url: pick.html_url,
        };
        setLatest(pickNewer(SITE_PUSH, publicInfo));
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ savedAt: Date.now(), data: publicInfo } satisfies CachedRepoEntry),
          );
        } catch {
          // Ignore storage quota errors
        }
      })
      .catch(() => {
        // Keep SITE_PUSH when offline or rate-limited
      });

    return () => ctrl.abort();
  }, []);

  return (
    <div className="mx-auto max-w-[1120px] px-3.5 pt-[4.6rem] sm:px-6 sm:pt-24">
      <div
        className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/85 px-3 py-1 text-[11px] shadow-[0_10px_28px_rgba(72,148,18,0.16),0_0_24px_rgba(124,232,255,0.24),inset_0_1px_0_rgba(255,255,255,0.95)] sm:px-4 sm:py-1.5 sm:text-sm"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.86) 0%, rgba(235,252,208,0.72) 100%)",
        }}
      >
        <span className="aero-status-dot shrink-0" aria-hidden="true" />
        <a
          href={latest.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-w-0 items-center gap-1 font-medium text-[var(--link-accent)] no-underline transition-colors duration-150 hover:text-[var(--text-accent)]"
        >
          <span className="truncate">
            Latest push: <strong className="font-semibold">{latest.name}</strong> ·{" "}
            {formatRelativeTime(latest.pushedAt)}
          </span>
          <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
