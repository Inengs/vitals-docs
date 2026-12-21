"use client";

import { useEffect, useMemo, useState } from "react";

type PlatformId = "darwin-amd64" | "darwin-arm64" | "linux-amd64" | "linux-arm64" | "windows-amd64" | "windows-arm64";
type Platform = { id: PlatformId; label: string; os: string; arch: string; archive: string };
type ReleaseAsset = { name: string; browser_download_url: string };
type Release = { tag_name: string; assets: ReleaseAsset[] };

const platforms: Platform[] = [
  { id: "darwin-amd64", label: "macOS · Intel", os: "darwin", arch: "amd64", archive: "tar.gz" },
  { id: "darwin-arm64", label: "macOS · Apple Silicon", os: "darwin", arch: "arm64", archive: "tar.gz" },
  { id: "linux-amd64", label: "Linux · AMD64", os: "linux", arch: "amd64", archive: "tar.gz" },
  { id: "linux-arm64", label: "Linux · ARM64", os: "linux", arch: "arm64", archive: "tar.gz" },
  { id: "windows-amd64", label: "Windows · AMD64", os: "windows", arch: "amd64", archive: "zip" },
  { id: "windows-arm64", label: "Windows · ARM64", os: "windows", arch: "arm64", archive: "zip" },
];

function detectPlatform(): PlatformId | null {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string; architecture?: string } };
  const platform = nav.userAgentData?.platform || navigator.platform || navigator.userAgent;
  const value = platform.toLowerCase();
  const os = /win/.test(value) ? "windows" : /mac|darwin/.test(value) ? "darwin" : /linux|x11/.test(value) ? "linux" : null;
  if (!os) return null;

  const reportedArch = nav.userAgentData?.architecture?.toLowerCase();
  if (reportedArch) {
    if (["arm", "arm64", "aarch64"].includes(reportedArch)) return `${os}-arm64` as PlatformId;
    if (["x86", "x86_64", "x64", "amd64"].includes(reportedArch)) return `${os}-amd64` as PlatformId;
  }
  // Legacy platform strings can identify x86, but cannot reliably distinguish Apple Silicon.
  if (/x86_64|win64|wow64|x64|amd64/.test(value)) return `${os}-amd64` as PlatformId;
  if (os !== "darwin" && /aarch64|arm64/.test(value)) return `${os}-arm64` as PlatformId;
  return null;
}

export default function DownloadSection() {
  const [recommended, setRecommended] = useState<PlatformId | null>(null);
  const [selected, setSelected] = useState<PlatformId>("darwin-arm64");
  const [release, setRelease] = useState<Release | null>(null);
  const [loadState, setLoadState] = useState<"loading" | "ready" | "unavailable">("loading");

  useEffect(() => {
    Promise.resolve().then(() => {
      const detected = detectPlatform();
      setRecommended(detected);
      if (detected) setSelected(detected);
    });
    fetch("https://api.github.com/repos/Inengs/vitals/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then((response) => {
        if (!response.ok) throw new Error("Latest release unavailable");
        return response.json() as Promise<Release>;
      })
      .then((latest) => {
        if (!latest.tag_name || !Array.isArray(latest.assets)) throw new Error("Invalid release response");
        setRelease(latest);
        setLoadState("ready");
      })
      .catch(() => setLoadState("unavailable"));
  }, []);

  const platform = platforms.find((item) => item.id === selected)!;
  const assetName = release ? `vitals_${release.tag_name.replace(/^v/, "")}_${platform.os}_${platform.arch}.${platform.archive}` : null;
  const downloadUrl = useMemo(() => release && assetName ? release.assets.find((asset) => asset.name === assetName)?.browser_download_url ?? null : null, [assetName, release]);
  const detectionLabel = recommended ? `Detected: ${platforms.find((item) => item.id === recommended)?.label}` : "Platform detection is unavailable or architecture is unclear. Choose your platform below.";

  return (
    <section id="downloads" className="border-y border-border bg-surface px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.2em] text-accent">Prebuilt binaries</p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">Get Started with Vitals</h2>
            <p className="mt-4 max-w-lg leading-7 text-text-secondary">Download a prebuilt Vitals binary for your operating system and CPU architecture. No Go installation is needed.</p>
            <p className="mt-4 text-sm text-text-muted" aria-live="polite">{detectionLabel}</p>
          </div>
          <div className="rounded-xl border border-border-strong bg-background p-5 sm:p-7">
            <label htmlFor="vitals-platform" className="block text-sm font-medium text-text-primary">Choose a platform</label>
            <select id="vitals-platform" value={selected} onChange={(event) => setSelected(event.target.value as PlatformId)} className="mt-2 min-h-12 w-full rounded-md border border-border-strong bg-surface px-3 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring">
              {platforms.map((option) => <option key={option.id} value={option.id}>{option.label} ({option.arch}){option.id === recommended ? " · Recommended" : ""}</option>)}
            </select>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              {downloadUrl ? <a href={downloadUrl} className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-mono text-sm font-semibold tracking-wide text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring">Download {platform.archive.toUpperCase()} archive ↗</a> : <span className="inline-flex min-h-12 items-center justify-center rounded-full border border-border-strong px-5 text-sm text-text-muted" role="status">{loadState === "loading" ? "Checking latest release…" : "Asset currently unavailable"}</span>}
              {release && <span className="font-mono text-xs text-text-muted">{release.tag_name}</span>}
            </div>
            {loadState === "unavailable" && <p className="mt-3 text-sm text-text-secondary">Could not load the latest release. Visit GitHub Releases to choose an available archive.</p>}
            {loadState === "ready" && !downloadUrl && <p className="mt-3 text-sm text-text-secondary">This platform archive is not present in the latest release. Check all releases for another build.</p>}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-5 text-sm">
          <a className="text-accent underline decoration-accent/50 underline-offset-4 hover:text-accent-hover" href="https://github.com/Inengs/vitals/releases" target="_blank" rel="noopener noreferrer">All releases</a>
          <a className="text-accent underline decoration-accent/50 underline-offset-4 hover:text-accent-hover" href="/docs/installation">Installation instructions</a>
          <a className="text-accent underline decoration-accent/50 underline-offset-4 hover:text-accent-hover" href="https://github.com/Inengs/vitals/blob/main/docs/release-security.md" target="_blank" rel="noopener noreferrer">Checksum, signature &amp; provenance verification</a>
        </div>
        <p className="mt-4 max-w-4xl text-sm leading-6 text-text-muted">Extract <code className="rounded border border-border-strong bg-code-bg px-1.5 py-0.5 font-mono">.tar.gz</code> archives with <code className="rounded border border-border-strong bg-code-bg px-1.5 py-0.5 font-mono">tar -xzf</code>; open Windows <code className="rounded border border-border-strong bg-code-bg px-1.5 py-0.5 font-mono">.zip</code> archives with File Explorer. If macOS or Linux blocks the extracted file, run <code className="rounded border border-border-strong bg-code-bg px-1.5 py-0.5 font-mono">chmod +x vitals</code>. Release verification artifacts are available when the tagged release workflow has completed successfully.</p>
      </div>
    </section>
  );
}
