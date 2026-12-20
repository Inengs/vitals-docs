import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border pt-8">
      <h2 className="text-2xl font-semibold tracking-tight text-text-primary">{title}</h2>
      <div className="mt-4 space-y-4 leading-7 text-text-secondary">{children}</div>
    </section>
  );
}

export default function QuickStartPage() {
  return (
    <article className="w-full space-y-10 pb-12">
      <header className="pb-2">
        <p className="text-sm font-medium text-accent">Getting Started</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-text-primary">Quick Start</h1>
        <p className="mt-4 text-lg leading-8 text-text-secondary">
          Install Vitals, generate a starter configuration for your project, and run its first environment checks.
        </p>
      </header>

      <Section id="install" title="1. Install Vitals">
        <p>Choose either installation method. The prebuilt executable does not require Go; installing with Go requires the Go version listed on the <Link href="/docs/installation" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Installation page</Link>.</p>
        <CodeBlock language="bash">{"go install github.com/Inengs/vitals/cmd/vitals@latest"}</CodeBlock>
        <p>After installation, make sure Go&apos;s binary directory is on your <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">PATH</code>. You can also download a matching prebuilt release; see <Link href="/docs/installation" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">all installation options</Link>.</p>
      </Section>

      <Section id="initialize" title="2. Create a configuration">
        <p>From the root of the project you want to check, run:</p>
        <CodeBlock language="bash">{"cd path/to/your-project\nvitals init"}</CodeBlock>
        <p><code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals init</code> scans recognized top-level files such as <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">go.mod</code>, <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">package.json</code>, Docker files, and dotenv examples, then creates <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals.yaml</code>. On success it prints a message in this format:</p>
        <CodeBlock language="text">{"Created vitals.yaml with N checks. Review it, then run: vitals check"}</CodeBlock>
        <p>The number depends on which recognized files are present. If none are detected, Vitals creates a minimal Go binary check and prints a notice to stderr. It will not overwrite an existing config unless you pass <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">--force</code>, which replaces it.</p>
        <p>Open the generated file and review its checks. Adjust or remove checks that do not match tools and services available on your machine. See the <Link href="/docs/configuration" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Configuration page</Link> for supported types and fields.</p>
      </Section>

      <Section id="run-checks" title="3. Run the checks">
        <p>With <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals.yaml</code> in the current directory, run:</p>
        <CodeBlock language="bash">{"vitals check"}</CodeBlock>
        <p>Vitals prints a report for the configured checks. Its exact messages and totals depend on your configuration and environment. A clean run exits with status <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">0</code>; failed checks exit with <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">1</code>, warnings without failures exit with <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">2</code>, and usage or configuration errors exit with <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">3</code>.</p>
        <p>To see the check types registered by your Vitals binary, run:</p>
        <CodeBlock language="bash">{"vitals list"}</CodeBlock>
      </Section>

      <nav aria-label="Related documentation" className="grid gap-3 border-t border-border-strong pt-6 sm:grid-cols-2">
        <Link href="/docs/installation" className="rounded-lg border border-border-strong p-4 transition-colors hover:bg-surface-hover">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">Previous</span>
          <span className="mt-1 block font-semibold">← Installation</span>
        </Link>
        <Link href="/docs/configuration" className="rounded-lg border border-border-strong p-4 transition-colors hover:bg-surface-hover">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">Next</span>
          <span className="mt-1 block font-semibold">Configuration File →</span>
        </Link>
      </nav>
    </article>
  );
}
