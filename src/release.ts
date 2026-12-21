import { GITHUB_REPO } from "./constants.ts";

export type FormatId = "exe" | "msi" | "dmgArm" | "dmgIntel" | "appImage" | "deb" | "rpm" | "apk";

export type Asset = { url: string; size: number };

export type Release = {
  version: string;
  publishedAt: string;
  assets: Partial<Record<FormatId, Asset>>;
};

// Matched on how each file name ends, so they keep working as the version in it changes.
const assetPatterns: Record<FormatId, RegExp> = {
  exe: /x64-setup\.exe$/,
  msi: /x64.*\.msi$/,
  dmgArm: /aarch64\.dmg$/,
  dmgIntel: /x64\.dmg$/,
  appImage: /amd64\.AppImage$/,
  deb: /amd64\.deb$/,
  rpm: /x86_64\.rpm$/,
  apk: /universal.*\.apk$/,
};

type GithubRelease = {
  tag_name: string;
  published_at: string;
  assets: { name: string; size: number; browser_download_url: string }[];
};

// The app's repository also has a release tagged `latest`, which holds only the updater's manifest.
const isAppRelease = (release: GithubRelease) => /^v\d/.test(release.tag_name);

function toRelease(github: GithubRelease): Release {
  const assets: Release["assets"] = {};
  for (const [id, pattern] of Object.entries(assetPatterns) as [FormatId, RegExp][]) {
    const asset = github.assets.find(({ name }) => pattern.test(name));
    if (asset) assets[id] = { url: asset.browser_download_url, size: asset.size };
  }
  return {
    version: github.tag_name.slice(1),
    publishedAt: github.published_at,
    assets,
  };
}

/** The newest published release of the app. Runs at build time and again in the browser. */
export async function fetchLatestRelease(token?: string): Promise<Release> {
  const get = async <T>(path: string): Promise<T> => {
    const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/${path}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${path}`);
    return response.json() as Promise<T>;
  };

  let github: GithubRelease | undefined = await get<GithubRelease>("releases/latest");
  if (!isAppRelease(github)) {
    github = (await get<GithubRelease[]>("releases?per_page=10")).find(isAppRelease);
  }
  if (!github) throw new Error("No published release found");
  return toRelease(github);
}

export function formatSize(bytes: number) {
  return `${Math.round(bytes / 1_000_000)} MB`;
}
