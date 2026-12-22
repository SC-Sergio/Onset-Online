import releasesData from '../data/releases.json';
import { launcher } from '../config/site.ts';
import { isExperimental, latestDownloadable, parseReleasesFile, type ReleasesFile } from './releases.ts';

export interface LauncherDownload {
  href: string;
  version: string | null;
  candidate: boolean;
  file: string | null;
  size: number | null;
  sha256: string | null;
}

/** Última release del launcher con instalador; sin datos, enlaza la página de releases. */
export function getLauncher(file: ReleasesFile = parseReleasesFile(releasesData)): LauncherDownload {
  const release = latestDownloadable(file.launcher?.releases ?? []);
  const installer = release?.installer;
  if (!release || !installer) {
    return { href: launcher.releasesUrl, version: null, candidate: false, file: null, size: null, sha256: null };
  }
  return {
    href: installer.url,
    version: release.version,
    candidate: isExperimental(release.channel),
    file: installer.name,
    size: installer.size,
    sha256: installer.sha256,
  };
}
