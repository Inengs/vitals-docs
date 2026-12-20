"use client";

import { useState } from "react";

export default function CodeBlock({ children, language = "bash" }: { children: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-border bg-code-bg">
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <span className="font-mono text-[11px] text-text-muted">{language}</span>
        <button type="button" onClick={copyCode} className="rounded px-2 py-1 text-xs text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-focus-ring" aria-label="Copy code to clipboard">{copied ? "Copied" : "Copy"}</button>
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-sm leading-6 text-code-fg"><code className="font-mono">{children}</code></pre>
    </div>
  );
}
