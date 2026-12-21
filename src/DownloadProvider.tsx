import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { detectDevice, type Device } from "./platforms";
import { fetchLatestRelease, type Release } from "./release";

const CACHE_KEY = "amber-release";

type Download = { release: Release; device: Device };

const DownloadContext = createContext<Download | null>(null);

/** Asks GitHub at most once per visit, as it limits how often one address may ask. */
async function loadLatestRelease(): Promise<Release> {
  const cached = sessionStorage.getItem(CACHE_KEY);
  if (cached) return JSON.parse(cached) as Release;
  const release = await fetchLatestRelease();
  sessionStorage.setItem(CACHE_KEY, JSON.stringify(release));
  return release;
}

/**
 * The release to offer and the visitor's device. Starts from the release known at build time, so links
 * work without JavaScript, then moves to a newer one if the app was released since.
 */
export function DownloadProvider({ children }: { children: ReactNode }) {
  const [release, setRelease] = useState<Release>(__RELEASE__);
  const [device, setDevice] = useState<Device>({ platform: null, format: null });

  useEffect(() => {
    void detectDevice().then(setDevice);
    loadLatestRelease()
      .then((latest) => {
        if (latest.publishedAt > __RELEASE__.publishedAt) setRelease(latest);
      })
      // Offline, rate limited or storage blocked: the release from the build still downloads.
      .catch(() => {});
  }, []);

  return <DownloadContext value={{ release, device }}>{children}</DownloadContext>;
}

export function useDownload() {
  const download = useContext(DownloadContext);
  if (!download) throw new Error("useDownload needs a DownloadProvider above it");
  return download;
}
