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

function Flag({ name, children }: { name: string; children: React.ReactNode }) {
  return <li><code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm text-text-primary">{name}</code> — {children}</li>;
}

export default function CommandsPage() {
  return (
    <article className="w-full space-y-10 pb-12">
      <header className="pb-2">
        <p className="text-sm font-medium text-accent">CLI Reference</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-text-primary">Commands</h1>
        <p className="mt-4 text-lg leading-8 text-text-secondary">
          Use Vitals to generate a starter config, run its checks, apply supported fixes, and inspect registered check types.
        </p>
      </header>

      <Section id="help" title="Help and command errors">
        <p>Run <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals help</code>, <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals --help</code>, or <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals -h</code> for the built-in usage summary. These forms exit successfully. Running Vitals with no command prints the summary and exits with code 3; an unknown command prints an error and the summary, also exiting with code 3.</p>
        <p>Command flags are parsed with Go&apos;s standard flag parser. An unknown flag or malformed flag value is reported on stderr and exits with code 3.</p>
      </Section>

      <Section id="init" title="vitals init">
        <p>Scans recognized top-level project files and writes a starter <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals.yaml</code>. Review the generated checks and edit the file for your project before relying on it.</p>
        <CodeBlock language="bash">{"vitals init [--force] [--stdout] [--dir DIRECTORY]"}</CodeBlock>
        <ul className="space-y-2">
          <Flag name="--dir DIRECTORY">Project directory to scan and, unless using <code className="font-mono text-sm">--stdout</code>, where to write <code className="font-mono text-sm">vitals.yaml</code>. Defaults to <code className="font-mono text-sm">.</code>.</Flag>
          <Flag name="--stdout">Print generated YAML to stdout instead of writing a config file. If nothing is detected, it prints a minimal template and a notice to stderr.</Flag>
          <Flag name="--force">Replace an existing <code className="font-mono text-sm">vitals.yaml</code>. Without it, init refuses to overwrite an existing file. This flag has no effect on stdout output.</Flag>
        </ul>
        <p>There are no required positional arguments. For example, preview generated YAML without writing it:</p>
        <CodeBlock language="bash">{"vitals init --dir . --stdout"}</CodeBlock>
        <p>To create the file in another project directory:</p>
        <CodeBlock language="bash">{"vitals init --dir ../my-project"}</CodeBlock>
        <p>On successful file creation, Vitals reports the number of generated checks and suggests running <code className="font-mono text-sm">vitals check</code>. If no recognized project files are found, the written template contains a Go binary check, but Vitals reports that nothing was detected. Read errors, render/write errors, or an existing file without <code className="font-mono text-sm">--force</code> exit with code 3.</p>
      </Section>

      <Section id="check" title="vitals check">
        <p>Loads the config, builds and runs its checks, then prints a text report by default. The default config path is <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals.yaml</code> in the current working directory.</p>
        <CodeBlock language="bash">{"vitals check [--json] [--config PATH] [--only TYPES] [--allow-exec]"}</CodeBlock>
        <ul className="space-y-2">
          <Flag name="--json">Write an indented JSON report instead of the text report. The report includes summary counts and per-check name, status, message, optional fix hint, and fixable flag.</Flag>
          <Flag name="--config PATH">Load a different configuration file. Defaults to <code className="font-mono text-sm">vitals.yaml</code>.</Flag>
          <Flag name="--only TYPES">Run only checks whose types match a comma-separated list, such as <code className="font-mono text-sm">binary,port_free</code>. Whitespace around names is trimmed. If nothing matches, Vitals reports an error and exits with code 3.</Flag>
          <Flag name="--allow-exec">Allow configured <code className="font-mono text-sm">command</code> checks to run shell code. They are skipped with a warning when this flag is absent. Use it only after reviewing and trusting the config.</Flag>
        </ul>
        <p>Examples for development:</p>
        <CodeBlock language="bash">{"# Run all configured checks\nvitals check\n\n# Quickly check only tool availability and a port\nvitals check --only binary,port_free\n\n# Use another config and emit machine-readable output\nvitals check --config ./config/vitals.yaml --json"}</CodeBlock>
        <p>Checks run concurrently with up to four workers and a five-second context deadline per check. A missing default config prints a hint to run <code className="font-mono text-sm">vitals init</code>; a missing explicitly selected config names that path. Invalid YAML, invalid check configuration, unknown check types, and unmatched filters exit with code 3.</p>
        <p>Result exit codes are 0 for all pass, 1 if any check fails, and 2 for warnings without failures. A failure takes priority over warnings. See <Link href="/docs/exit-codes" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Exit Codes</Link> for the full list.</p>
      </Section>

      <Section id="fix" title="vitals fix">
        <p>Runs configured checks, applies available automatic fixes, then runs the checks again and prints a text report of the final results.</p>
        <CodeBlock language="bash">{"vitals fix [--yes] [--config PATH] [--only TYPES] [--allow-exec]"}</CodeBlock>
        <ul className="space-y-2">
          <Flag name="--yes">Apply available fixes without asking for confirmation.</Flag>
          <Flag name="--config PATH">Load a different configuration file. Defaults to <code className="font-mono text-sm">vitals.yaml</code>.</Flag>
          <Flag name="--only TYPES">Run only checks with types in the comma-separated list. Whitespace around names is trimmed; no matches is an error with exit code 3.</Flag>
          <Flag name="--allow-exec">Allow configured command checks to execute. Without it, they are skipped with a warning. Review and trust the configuration first.</Flag>
        </ul>
        <p>Currently, the built-in automatic fix is the <code className="font-mono text-sm">file_exists</code> check&apos;s <code className="font-mono text-sm">copy_from</code> operation. Fixes are confirmed individually when interactive. Any answer other than <code className="font-mono text-sm">y</code> or <code className="font-mono text-sm">yes</code> skips that fix.</p>
        <CodeBlock language="bash">{"# Local interactive run\nvitals fix\n\n# Non-interactive run after reviewing the config\nvitals fix --yes"}</CodeBlock>
        <p>Without <code className="font-mono text-sm">--yes</code>, fix refuses to start if the <code className="font-mono text-sm">CI</code> environment variable is non-empty or stdin is not a terminal. In those cases it exits with code 3 and asks for <code className="font-mono text-sm">--yes</code>. For CI, supply <code className="font-mono text-sm">--yes</code> only when applying configured fixes automatically is intended. After fixes are attempted, Vitals reruns checks; a fix error causes exit code 3 even though it still prints the final report.</p>
      </Section>

      <Section id="list" title="vitals list">
        <p>Prints a heading followed by the sorted, comma-separated check type names registered in this Vitals binary. It does not load a configuration file.</p>
        <CodeBlock language="bash">{"vitals list"}</CodeBlock>
        <p>Use it to inspect available check types, then refer to <Link href="/docs/checks" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Checks</Link> for their behavior and fields.</p>
      </Section>

      <Section id="ci" title="A CI check">
        <p>For a CI job that should report results as JSON and fail when checks fail or configuration is invalid, run:</p>
        <CodeBlock language="bash">{"vitals check --config ./vitals.yaml --json"}</CodeBlock>
        <p>Vitals returns its documented exit status to the shell; the CI system can use that status to mark the step. Command checks remain skipped unless <code className="font-mono text-sm">--allow-exec</code> is explicitly provided. See <Link href="/docs/quick-start" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Quick Start</Link> to create the first config and <Link href="/docs/configuration" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Configuration File</Link> for its structure.</p>
      </Section>

      <nav aria-label="Related documentation" className="grid gap-3 border-t border-border-strong pt-6 sm:grid-cols-2">
        <Link href="/docs/checks" className="rounded-lg border border-border-strong p-4 transition-colors hover:bg-surface-hover">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">Related</span>
          <span className="mt-1 block font-semibold">← Checks</span>
        </Link>
        <Link href="/docs/exit-codes" className="rounded-lg border border-border-strong p-4 transition-colors hover:bg-surface-hover">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">Related</span>
          <span className="mt-1 block font-semibold">Exit Codes →</span>
        </Link>
      </nav>
    </article>
  );
}
