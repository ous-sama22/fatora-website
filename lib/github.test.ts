import { describe, expect, it } from "vitest";
import fc from "fast-check";
import { selectLatestRelease, type GitHubRelease } from "./github";

/**
 * Tests for the pure `selectLatestRelease` selection logic.
 * Validates Property 29 (Requirements 25.3, 25.5).
 */

const exeAsset = (url = "https://example.com/fatora-setup.exe") => ({
  name: "fatora-setup.exe",
  browser_download_url: url,
});

describe("selectLatestRelease — example cases", () => {
  it("returns null for empty / nullish input", () => {
    expect(selectLatestRelease([])).toBeNull();
    expect(selectLatestRelease(null)).toBeNull();
    expect(selectLatestRelease(undefined)).toBeNull();
  });

  it("ignores draft releases", () => {
    const releases: GitHubRelease[] = [
      {
        draft: true,
        prerelease: false,
        published_at: "2024-05-01T00:00:00Z",
        assets: [exeAsset("https://example.com/draft.exe")],
      },
    ];
    expect(selectLatestRelease(releases)).toBeNull();
  });

  it("ignores prerelease releases", () => {
    const releases: GitHubRelease[] = [
      {
        draft: false,
        prerelease: true,
        published_at: "2024-05-01T00:00:00Z",
        assets: [exeAsset("https://example.com/beta.exe")],
      },
    ];
    expect(selectLatestRelease(releases)).toBeNull();
  });

  it("picks the most recent non-draft, non-prerelease release", () => {
    const releases: GitHubRelease[] = [
      {
        draft: false,
        prerelease: false,
        published_at: "2024-01-01T00:00:00Z",
        assets: [exeAsset("https://example.com/old.exe")],
      },
      {
        draft: false,
        prerelease: false,
        published_at: "2024-06-01T00:00:00Z",
        assets: [exeAsset("https://example.com/new.exe")],
      },
      {
        // newer date but it's a draft — must be ignored
        draft: true,
        prerelease: false,
        published_at: "2024-12-01T00:00:00Z",
        assets: [exeAsset("https://example.com/draft.exe")],
      },
    ];
    expect(selectLatestRelease(releases)).toBe("https://example.com/new.exe");
  });

  it("returns null when the latest release has no .exe asset", () => {
    const releases: GitHubRelease[] = [
      {
        draft: false,
        prerelease: false,
        published_at: "2024-06-01T00:00:00Z",
        assets: [
          { name: "fatora.zip", browser_download_url: "https://x/y.zip" },
          { name: "checksums.txt", browser_download_url: "https://x/y.txt" },
        ],
      },
    ];
    expect(selectLatestRelease(releases)).toBeNull();
  });

  it("matches .exe case-insensitively", () => {
    const releases: GitHubRelease[] = [
      {
        draft: false,
        prerelease: false,
        published_at: "2024-06-01T00:00:00Z",
        assets: [
          {
            name: "Fatora-Setup.EXE",
            browser_download_url: "https://example.com/upper.EXE",
          },
        ],
      },
    ];
    expect(selectLatestRelease(releases)).toBe("https://example.com/upper.EXE");
  });
});

describe("selectLatestRelease — property based (Property 29)", () => {
  const arbAsset = fc.record({
    name: fc.oneof(
      fc.constant("fatora-setup.exe"),
      fc.constant("notes.txt"),
      fc.constant("archive.zip"),
      fc.string()
    ),
    browser_download_url: fc.webUrl(),
  });

  const arbRelease = fc.record({
    draft: fc.boolean(),
    prerelease: fc.boolean(),
    published_at: fc
      .date({ min: new Date("2000-01-01"), max: new Date("2100-01-01") })
      .map((d) => d.toISOString()),
    assets: fc.array(arbAsset, { maxLength: 5 }),
  });

  it("never selects a draft or prerelease, and only ever returns an .exe url or null", () => {
    fc.assert(
      fc.property(fc.array(arbRelease, { maxLength: 8 }), (releases) => {
        const result = selectLatestRelease(releases);

        if (result === null) {
          return true; // null is always a valid "unavailable" answer
        }

        // The result must be the .exe url of the most-recent published release.
        const published = releases
          .filter((r) => !r.draft && !r.prerelease)
          .sort(
            (a, b) => Date.parse(b.published_at) - Date.parse(a.published_at)
          );

        expect(published.length).toBeGreaterThan(0);
        const latest = published[0];
        const expected = latest.assets.find((a) =>
          a.name.toLowerCase().endsWith(".exe")
        );
        expect(expected).toBeDefined();
        expect(result).toBe(expected!.browser_download_url);
        return true;
      })
    );
  });

  it("returns null whenever every release is a draft or prerelease", () => {
    const onlyExcluded = fc.array(
      arbRelease.map((r) => ({ ...r, draft: true })),
      { minLength: 1, maxLength: 6 }
    );
    fc.assert(
      fc.property(onlyExcluded, (releases) => {
        expect(selectLatestRelease(releases)).toBeNull();
        return true;
      })
    );
  });
});
