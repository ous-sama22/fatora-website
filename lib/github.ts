/**
 * GitHub Release resolution for the Fatora download button.
 *
 * The selection logic is split out into a PURE, testable function
 * (`selectLatestRelease`) so it can be exercised by property-based tests
 * without any network access. `getLatestRelease` does the I/O (fetch + ISR
 * caching) and delegates the decision to the pure function.
 */

/** A single downloadable asset attached to a GitHub release. */
export interface GitHubAsset {
  name: string;
  browser_download_url: string;
}

/** Minimal shape of a GitHub release object we care about. */
export interface GitHubRelease {
  draft: boolean;
  prerelease: boolean;
  /** ISO-8601 timestamp; may be null for unpublished releases. */
  published_at: string | null;
  assets: GitHubAsset[];
}

const OWNER = process.env.NEXT_PUBLIC_GH_OWNER ?? "ous-sama22";
const REPO = process.env.NEXT_PUBLIC_GH_REPO ?? "fatora-website";

/**
 * Pure selection logic — no I/O, fully testable.
 *
 * Rules (Requirements 25.3 & 25.5, Property 29):
 *  - ignore draft releases
 *  - ignore prerelease releases
 *  - among the remaining releases, pick the most recent by `published_at`
 *  - from that release, return the `browser_download_url` of the first asset
 *    whose name ends with `.exe`
 *  - return `null` whenever no suitable release/asset exists. `null` is the
 *    explicit "unavailable" signal — we NEVER return a broken or guessed link.
 */
export function selectLatestRelease(
  releases: GitHubRelease[] | null | undefined
): string | null {
  if (!Array.isArray(releases) || releases.length === 0) {
    return null;
  }

  const published = releases.filter(
    (r) =>
      r != null &&
      r.draft === false &&
      r.prerelease === false &&
      typeof r.published_at === "string" &&
      r.published_at.length > 0
  );

  if (published.length === 0) {
    return null;
  }

  // Most recent first. `published_at` is a valid ISO string here, so
  // Date.parse yields a comparable epoch value.
  published.sort(
    (a, b) =>
      Date.parse(b.published_at as string) -
      Date.parse(a.published_at as string)
  );

  const latest = published[0];

  if (!Array.isArray(latest.assets)) {
    return null;
  }

  const exe = latest.assets.find(
    (a) =>
      a != null &&
      typeof a.name === "string" &&
      a.name.toLowerCase().endsWith(".exe") &&
      typeof a.browser_download_url === "string" &&
      a.browser_download_url.length > 0
  );

  return exe ? exe.browser_download_url : null;
}

/**
 * Resolves the latest published Windows installer download URL from GitHub.
 *
 * Uses the `releases/latest` endpoint (which already excludes drafts and
 * prereleases) and wraps the result through `selectLatestRelease` so the
 * exact same selection rules apply. Fetched with ISR revalidation so the
 * resolved URL is baked into the page and served quickly.
 *
 * Returns `null` on any error or when no `.exe` asset is available; callers
 * render a disabled "bientôt disponible" state rather than a broken link.
 */
export async function getLatestRelease(): Promise<string | null> {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/releases/latest`;

  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      // ISR: re-resolve at most once per hour.
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    const release = (await res.json()) as GitHubRelease;
    // `releases/latest` returns a single release; wrap it in an array so the
    // pure selection logic is reused verbatim.
    return selectLatestRelease([release]);
  } catch {
    return null;
  }
}
