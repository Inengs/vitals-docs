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

function FieldTable({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[38rem] text-left text-sm">
        <thead className="bg-surface text-text-primary">
          <tr>
            <th className="px-4 py-3 font-semibold">Field</th>
            <th className="px-4 py-3 font-semibold">Required / type</th>
            <th className="px-4 py-3 font-semibold">Behavior</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map(([field, type, description]) => (
            <tr key={field}>
              <td className="px-4 py-3 align-top font-mono text-xs text-text-primary">{field}</td>
              <td className="px-4 py-3 align-top text-text-secondary">{type}</td>
              <td className="px-4 py-3 align-top text-text-secondary">{description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ConfigurationPage() {
  return (
    <article className="w-full space-y-10 pb-12">
      <header className="pb-2">
        <p className="text-sm font-medium text-accent">Configuration</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-text-primary">Configuration File</h1>
        <p className="mt-4 text-lg leading-8 text-text-secondary">
          Define the tools, files, environment variables, ports, and services Vitals should check in your project.
        </p>
      </header>

      <Section id="purpose-location" title="Purpose and location">
        <p><code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals.yaml</code> is the YAML file that tells Vitals which checks to build and run. By default, Vitals loads this filename from the process&apos;s current working directory when you run <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals check</code> or <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals fix</code>.</p>
        <p>Choose another configuration file with <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">--config</code>:</p>
        <CodeBlock language="bash">{"vitals check --config ./config/vitals.yaml"}</CodeBlock>
        <p>Check paths such as <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">path</code>, <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">file</code>, and <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">copy_from</code> are used as paths by the checks from the current working directory; choosing a different config path does not change that working directory.</p>
      </Section>

      <Section id="structure" title="YAML structure">
        <p>The top-level key is <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">checks</code>, a YAML sequence. Add one mapping per check. Each mapping needs a <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">type</code> matching a registered check name; the other keys depend on that type.</p>
        <CodeBlock language="yaml">{"checks:\n  - type: binary\n    name: go\n  - type: port_free\n    port: 8080"}</CodeBlock>
        <p>Here, the first item checks for the Go executable, and the second checks whether port 8080 appears free. Repeat the list item form to configure multiple independent checks. Vitals runs configured checks concurrently.</p>
        <p>The built-in registered types are <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">binary</code>, <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">command</code>, <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">docker_running</code>, <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">env_var</code>, <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">file_exists</code>, <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">port_free</code>, and <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">tcp_reachable</code>. Run <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals list</code> to see the types registered by your installed binary.</p>
      </Section>

      <Section id="binary" title="binary">
        <p>Checks whether an executable is on <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">PATH</code>. With a version constraint, Vitals also runs the executable to read and compare its version.</p>
        <FieldTable rows={[
          ["name", "Required · string", "Executable name; must not be blank."],
          ["version", "Optional · string", "Semantic version constraint, such as \">=1.22\". If omitted or empty, presence on PATH is enough. Invalid constraints are configuration errors."],
          ["version_args", "Optional · list of strings", "Arguments passed directly to the executable when checking its version. Defaults to [\"--version\"] when omitted or empty."],
        ]} />
        <p>Example: require Go 1.22 or newer and ask a tool that uses a different version flag with the configured arguments:</p>
        <CodeBlock language="yaml">{"- type: binary\n  name: go\n  version: \">=1.22\"\n  version_args: [\"version\"]"}</CodeBlock>
        <p>Version output must contain a recognizable semantic version for Vitals to compare it. Unrecognized output produces a warning. Without <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">version</code>, Vitals does not run the executable.</p>
      </Section>

      <Section id="command" title="command">
        <p>Runs a shell command and passes when it exits successfully. The check is skipped with a warning unless you explicitly enable it for that invocation with <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">--allow-exec</code>.</p>
        <FieldTable rows={[["run", "Required · non-empty string", "Shell command text. Vitals executes it with sh -c when --allow-exec is supplied."]]} />
        <CodeBlock language="yaml">{"- type: command\n  run: \"test -f go.mod\""}</CodeBlock>
        <p>Command checks execute code from the configuration with your user permissions. Review and trust the file before running <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals check --allow-exec</code>. Without that flag, the command does not run.</p>
      </Section>

      <Section id="docker-running" title="docker_running">
        <p>Checks that Docker is on PATH and that <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">docker info</code> succeeds. It accepts no required or consumed configuration fields.</p>
        <CodeBlock language="yaml">{"- type: docker_running"}</CodeBlock>
      </Section>

      <Section id="env-var" title="env_var">
        <p>Checks for a non-empty variable in the current process environment. If it is unset or empty and a dotenv file is configured, Vitals checks that file too. The <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">from</code> value is only used in the missing-variable fix hint; it does not load values.</p>
        <FieldTable rows={[
          ["name", "Required · non-empty string", "Environment variable name to look up."],
          ["file", "Optional · string", "Dotenv file to inspect when the process variable is unset or empty. No default file is read."],
          ["from", "Optional · string", "Example/source path included in the fix hint when the variable is missing. It does not provide a value or copy a file."],
        ]} />
        <CodeBlock language="yaml">{"- type: env_var\n  name: DATABASE_URL\n  file: .env\n  from: .env.example"}</CodeBlock>
        <p>Vitals reports only whether the variable is present and its character count; it does not print the value. A missing variable or unreadable configured dotenv file results in a warning.</p>
      </Section>

      <Section id="file-exists" title="file_exists">
        <p>Checks that a path exists and is not a directory. The optional copy source can provide a built-in fix for a missing file when using <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals fix</code>.</p>
        <FieldTable rows={[
          ["path", "Required · non-empty string", "Path that must exist as a non-directory file."],
          ["fix", "Optional · string", "Text shown as a fix hint if the path is missing. It is not executed by the built-in fixer."],
          ["copy_from", "Optional · string", "Source file copied to path by the built-in fixer when the destination is missing. When set, it supplies the fix hint instead of fix."],
        ]} />
        <CodeBlock language="yaml">{"- type: file_exists\n  path: .env\n  copy_from: .env.example"}</CodeBlock>
        <p>For <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">copy_from</code>, both paths must be local relative paths. The source must be a regular non-symlink file no larger than 1 MiB; the destination is not overwritten and is created with restrictive permissions. The copy runs only through the <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">fix</code> command.</p>
      </Section>

      <Section id="port-free" title="port_free">
        <p>Attempts a TCP connection to the specified host and port. If a connection succeeds, the port is in use and the check fails. A connection error is treated as “appears free,” so an unreachable host can produce a false positive.</p>
        <FieldTable rows={[
          ["port", "Required · integer", "TCP port from 1 through 65535."],
          ["host", "Optional · string", "Host to probe. Defaults to localhost when omitted or empty."],
        ]} />
        <CodeBlock language="yaml">{"- type: port_free\n  host: 127.0.0.1\n  port: 8080"}</CodeBlock>
      </Section>

      <Section id="tcp-reachable" title="tcp_reachable">
        <p>Attempts to connect to a TCP service and passes only when the connection succeeds. The connection attempt uses a five-second timeout.</p>
        <FieldTable rows={[
          ["host", "Required · non-empty string", "Hostname or IP address of the service."],
          ["port", "Required · integer", "TCP port from 1 through 65535."],
        ]} />
        <CodeBlock language="yaml">{"- type: tcp_reachable\n  host: localhost\n  port: 5432"}</CodeBlock>
      </Section>

      <Section id="complete-example" title="Complete example">
        <p>This example checks for a suitable Go toolchain, Docker, a configured database URL, an optional local database service, and an available local web port. The command check demonstrates an opt-in check and stays skipped unless you pass <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">--allow-exec</code>.</p>
        <CodeBlock language="yaml">{"checks:\n  - type: binary\n    name: go\n    version: \">=1.22\"\n\n  - type: docker_running\n\n  - type: env_var\n    name: DATABASE_URL\n    file: .env\n    from: .env.example\n\n  - type: file_exists\n    path: .env\n    copy_from: .env.example\n\n  - type: tcp_reachable\n    host: localhost\n    port: 5432\n\n  - type: port_free\n    host: localhost\n    port: 8080\n\n  - type: command\n    run: \"test -f go.mod\""}</CodeBlock>
        <p>The <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">checks</code> list contains seven separate checks. Remove checks for tools or services your project does not use; configure the database host and ports to match your setup. Here, <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">tcp_reachable</code> expects a service on port 5432, while <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">port_free</code> expects port 8080 not to accept connections.</p>
      </Section>

      <Section id="errors-limitations" title="Validation and errors">
        <p>Vitals reports an error and exits when it cannot read the selected file, parse its YAML, build a configured check, or find a registered type. Each check item must have a non-empty type. Check factories then validate their own required fields; for example, a port outside 1–65535 or an invalid binary version constraint is rejected.</p>
        <p>The current loader does not comprehensively validate a schema: unknown fields are not generally rejected, and wrong-typed optional values may be treated as empty or as the default. Use the field types listed above. An empty or omitted <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">checks</code> list is accepted and results in no configured checks. A syntactically valid but unknown check type fails later when checks are built.</p>
        <p>For a guided setup, see <Link href="/docs/quick-start" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Quick Start</Link>. To review what each check does, visit <Link href="/docs/checks" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Checks</Link>.</p>
      </Section>

      <nav aria-label="Related documentation" className="grid gap-3 border-t border-border-strong pt-6 sm:grid-cols-2">
        <Link href="/docs/quick-start" className="rounded-lg border border-border-strong p-4 transition-colors hover:bg-surface-hover">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">Previous</span>
          <span className="mt-1 block font-semibold">← Quick Start</span>
        </Link>
        <Link href="/docs/checks" className="rounded-lg border border-border-strong p-4 transition-colors hover:bg-surface-hover">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">Next</span>
          <span className="mt-1 block font-semibold">Check Types →</span>
        </Link>
      </nav>
    </article>
  );
}
