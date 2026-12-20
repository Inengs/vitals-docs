import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";

function CheckSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border pt-8">
      <h2 className="text-2xl font-semibold tracking-tight text-text-primary">{title}</h2>
      <div className="mt-4 space-y-4 leading-7 text-text-secondary">{children}</div>
    </section>
  );
}

function Details({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc space-y-2 pl-6">{children}</ul>;
}

function Field({ name, children }: { name: string; children: React.ReactNode }) {
  return <li><code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm text-text-primary">{name}</code>: {children}</li>;
}

export default function ChecksPage() {
  return (
    <article className="w-full space-y-10 pb-12">
      <header className="pb-2">
        <p className="text-sm font-medium text-accent">Configuration</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-text-primary">Checks</h1>
        <p className="mt-4 text-lg leading-8 text-text-secondary">
          Vitals builds and runs the check types registered by its binary from the entries in <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals.yaml</code>.
        </p>
      </header>

      <CheckSection id="results" title="Read check results">
        <p>Each check returns a name, status, message, and optional fix hint. The text report displays the status and message; JSON uses the same status names.</p>
        <ul className="space-y-2">
          <li><strong className="text-text-primary">Pass</strong> — the check condition was met.</li>
          <li><strong className="text-text-primary">Warn</strong> — Vitals could not confirm the condition or deliberately skipped a check. Review the message; the overall command exits with warning status when there are no failures.</li>
          <li><strong className="text-text-primary">Fail</strong> — the condition was not met or the check operation failed. Any failure makes the overall check command exit as failed.</li>
        </ul>
        <p>Configuration and usage errors happen before a check result is produced. They are reported as command errors, not as a check&apos;s Pass, Warn, or Fail result.</p>
      </CheckSection>

      <CheckSection id="binary" title="binary">
        <p>Checks whether an executable can be found on PATH. When a version constraint is configured, Vitals runs the executable with the configured arguments, extracts a recognizable semantic version, and compares it with the constraint.</p>
        <Details>
          <Field name="name">Required non-blank string: executable name.</Field>
          <Field name="version">Optional string: semantic version constraint such as <code className="font-mono text-sm">&gt;=1.22</code>. Without it, PATH presence is enough.</Field>
          <Field name="version_args">Optional list of strings: argv passed directly to the executable for version detection. Defaults to <code className="font-mono text-sm">[&quot;--version&quot;]</code> when absent or empty.</Field>
        </Details>
        <CodeBlock language="yaml">{"- type: binary\n  name: go\n  version: \">=1.22\"\n  version_args: [\"version\"]"}</CodeBlock>
        <p><strong className="text-text-primary">Pass:</strong> the executable exists and, when constrained, its parsed version satisfies the constraint. <strong className="text-text-primary">Fail:</strong> it is missing or its parsed version does not satisfy the constraint. <strong className="text-text-primary">Warn:</strong> Vitals cannot determine or parse a version. A bad version constraint is a configuration error. No automatic fixer is implemented.</p>
      </CheckSection>

      <CheckSection id="command" title="command">
        <p>Runs a non-empty shell command and passes when the command exits successfully.</p>
        <Details><Field name="run">Required non-empty string: shell command text.</Field></Details>
        <CodeBlock language="yaml">{"- type: command\n  run: \"test -f go.mod\""}</CodeBlock>
        <p><strong className="text-text-primary">Pass:</strong> the command exits successfully. <strong className="text-text-primary">Fail:</strong> it exits unsuccessfully or is stopped by the runner&apos;s deadline. <strong className="text-text-primary">Warn:</strong> by default the command is skipped. It runs only when the CLI invocation includes <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">--allow-exec</code>; Vitals invokes it using <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">sh -c</code>, so review and trust the configuration first. Captured output is capped at 2048 bytes. No automatic fixer is implemented.</p>
      </CheckSection>

      <CheckSection id="docker-running" title="docker_running">
        <p>Looks for <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">docker</code> on PATH and runs <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">docker info</code> to check daemon access. This type consumes no configuration fields.</p>
        <CodeBlock language="yaml">{"- type: docker_running"}</CodeBlock>
        <p><strong className="text-text-primary">Pass:</strong> Docker is found and <code className="font-mono text-sm">docker info</code> succeeds. <strong className="text-text-primary">Fail:</strong> Docker is missing from PATH or the daemon cannot be accessed. It does not return Warn for these cases. No automatic fixer is implemented.</p>
      </CheckSection>

      <CheckSection id="env-var" title="env_var">
        <p>Checks whether a named variable has a non-empty value in the current process environment. If that is unset or empty, it can inspect a specified dotenv file.</p>
        <Details>
          <Field name="name">Required non-empty string: variable name.</Field>
          <Field name="file">Optional string: dotenv file to inspect after the process environment. There is no default file.</Field>
          <Field name="from">Optional string: source path included in the missing-variable fix hint only; it does not load or copy a value.</Field>
        </Details>
        <CodeBlock language="yaml">{"- type: env_var\n  name: DATABASE_URL\n  file: .env\n  from: .env.example"}</CodeBlock>
        <p><strong className="text-text-primary">Pass:</strong> a non-empty value is found in the process environment or configured file. <strong className="text-text-primary">Warn:</strong> the value is missing/empty, or the configured file cannot be read. Vitals reports presence and character count, not the value. No automatic fixer is implemented; <code className="font-mono text-sm">from</code> only appears in a hint.</p>
      </CheckSection>

      <CheckSection id="file-exists" title="file_exists">
        <p>Checks that a path exists and is not a directory.</p>
        <Details>
          <Field name="path">Required non-empty string: path to check.</Field>
          <Field name="fix">Optional string: hint shown when the path is missing. It is not executed by the built-in fixer.</Field>
          <Field name="copy_from">Optional string: source file to copy into <code className="font-mono text-sm">path</code> when missing. When set, its copy hint takes precedence over <code className="font-mono text-sm">fix</code>.</Field>
        </Details>
        <CodeBlock language="yaml">{"- type: file_exists\n  path: .env\n  copy_from: .env.example"}</CodeBlock>
        <p><strong className="text-text-primary">Pass:</strong> the path exists and is not a directory. <strong className="text-text-primary">Fail:</strong> it is missing, is a directory, or cannot be accessed. The check itself does not warn. This is the only built-in check with automatic fixing: when missing and configured with <code className="font-mono text-sm">copy_from</code>, <code className="font-mono text-sm">vitals fix</code> can copy the source after confirmation (or with <code className="font-mono text-sm">--yes</code>). Both paths must be local relative paths; the source must be a regular non-symlink file no larger than 1 MiB. The destination is not overwritten.</p>
      </CheckSection>

      <CheckSection id="port-free" title="port_free">
        <p>Attempts to connect to a host and TCP port to determine whether something is listening there.</p>
        <Details>
          <Field name="port">Required integer from 1 through 65535.</Field>
          <Field name="host">Optional string; defaults to <code className="font-mono text-sm">localhost</code> when absent or empty.</Field>
        </Details>
        <CodeBlock language="yaml">{"- type: port_free\n  host: 127.0.0.1\n  port: 8080"}</CodeBlock>
        <p><strong className="text-text-primary">Pass:</strong> the connection attempt fails, so the port appears free. <strong className="text-text-primary">Fail:</strong> a connection succeeds, meaning a service is listening. The dial timeout is two seconds. Important limitation: every connection error is treated as “appears free,” including host/network failures, so this check can report a false positive. No automatic fixer is implemented.</p>
      </CheckSection>

      <CheckSection id="tcp-reachable" title="tcp_reachable">
        <p>Attempts to establish a TCP connection to a service.</p>
        <Details>
          <Field name="host">Required non-empty string: hostname or IP address.</Field>
          <Field name="port">Required integer from 1 through 65535.</Field>
        </Details>
        <CodeBlock language="yaml">{"- type: tcp_reachable\n  host: localhost\n  port: 5432"}</CodeBlock>
        <p><strong className="text-text-primary">Pass:</strong> the connection succeeds. <strong className="text-text-primary">Fail:</strong> the service is unreachable or the attempt times out. Its dial timeout is five seconds. No automatic fixer is implemented.</p>
      </CheckSection>

      <CheckSection id="execution" title="Execution and limitations">
        <p>The CLI runs configured checks concurrently, with up to four workers and a five-second context deadline per check. A check may also have its own dial timeout; <code className="font-mono text-sm">port_free</code> uses two seconds and <code className="font-mono text-sm">tcp_reachable</code> uses five seconds. Check implementations receive that context, so a check that observes cancellation can stop when its deadline expires.</p>
        <p>Only <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">file_exists</code> implements the <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">Fixer</code> interface, and only its configured <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">copy_from</code> operation is marked fixable. Other messages may include hints, but a hint is not an automatic fix.</p>
        <p>For the YAML file shape and field reference, see <Link href="/docs/configuration" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Configuration File</Link>. For CLI options and command behavior, see <Link href="/docs/commands" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Commands</Link>.</p>
      </CheckSection>

      <nav aria-label="Related documentation" className="grid gap-3 border-t border-border-strong pt-6 sm:grid-cols-2">
        <Link href="/docs/configuration" className="rounded-lg border border-border-strong p-4 transition-colors hover:bg-surface-hover">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">Previous</span>
          <span className="mt-1 block font-semibold">← Configuration File</span>
        </Link>
        <Link href="/docs/commands" className="rounded-lg border border-border-strong p-4 transition-colors hover:bg-surface-hover">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">Next</span>
          <span className="mt-1 block font-semibold">Commands →</span>
        </Link>
      </nav>
    </article>
  );
}
