/**
 * Export site saves to the markdown files in the repo: every entity row whose source is not
 * yet the file's content becomes one commit through the GitHub contents API. Runs after each
 * site save and at the end of each import, so a commit that failed is retried by the next run.
 *
 * No `@/` imports here: scripts/codex-db.mts runs this file under Node type-stripping.
 */
import { d1Query, d1Write } from './d1.ts';
import type { D1Config } from './d1.ts';

export interface GitHubTarget {
  token: string;
  /** owner/name */
  repo: string;
  branch: string;
}

export function gitHubTargetFromEnv(env: Record<string, string | undefined> = process.env): GitHubTarget | null {
  const token = env.GITHUB_TOKEN;
  if (!token) return null;
  return {
    token,
    repo: env.GITHUB_REPO ?? env.GITHUB_REPOSITORY ?? 'CaptainCrouton89/alaria-map-site',
    branch: env.GITHUB_BRANCH ?? 'main',
  };
}

export interface ExportResult {
  committed: string[];
  /** Files GitHub refused because the repo's copy changed; the next import settles which version stands. */
  refused: string[];
}

export async function exportUnexported(cfg: D1Config, gh: GitHubTarget): Promise<ExportResult> {
  const rows = await d1Query<{ file: string; id: string; source: string; source_sha: string; git_sha: string; updated_by: string }>(
    cfg,
    'SELECT file, id, source, source_sha, git_sha, updated_by FROM entity WHERE source_sha != git_sha',
  );
  const result: ExportResult = { committed: [], refused: [] };
  for (const row of rows) {
    const res = await fetch(
      `https://api.github.com/repos/${gh.repo}/contents/content/codex/entities/${encodeURIComponent(row.file)}`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${gh.token}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'alaria-codex',
          'X-GitHub-Api-Version': '2022-11-28',
        },
        body: JSON.stringify({
          message: `codex: edit ${row.id} (via site, ${row.updated_by})`,
          content: Buffer.from(row.source, 'utf8').toString('base64'),
          // The file version the row was built on: GitHub refuses the commit if the file moved on.
          sha: row.git_sha,
          branch: gh.branch,
        }),
        cache: 'no-store',
      },
    );
    if (res.status === 409 || res.status === 422) {
      result.refused.push(row.file);
      continue;
    }
    if (!res.ok) throw new Error(`GitHub commit of ${row.file} failed: ${res.status} ${await res.text()}`);
    // Guarded on source_sha so a save that landed during the commit stays marked as unexported.
    await d1Write(cfg, [{
      sql: 'UPDATE entity SET git_sha = ? WHERE file = ? AND source_sha = ?',
      params: [row.source_sha, row.file, row.source_sha],
    }]);
    result.committed.push(row.file);
  }
  return result;
}
