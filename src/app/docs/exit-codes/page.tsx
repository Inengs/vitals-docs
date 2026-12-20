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

export default function ExitCodesPage() {
  return (
    <article className="w-full space-y-10 pb-12">
      <header className="pb-2">
        <p className="text-sm font-medium text-accent">CLI Reference</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-text-primary">Exit Codes</h1>
        <p className="mt-4 text-lg leading-8 text-text-secondary">
          Vitals returns a numeric status to the shell so scripts and CI jobs can tell whether checks passed, warned, failed, or could not run.
        </p>
      </header>

      <Section id="reference" title="Exit code reference">
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-surface text-text-primary">
              <tr>
                <th className="px-4 py-3 font-semibold">Code</th>
                <th className="px-4 py-3 font-semibold">Meaning</th>
                <th className="px-4 py-3 font-semibold">When returned</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-text-secondary">
              <tr><td className="px-4 py-3 font-mono text-text-primary">0</td><td className="px-4 py-3">Success</td><td className="px-4 py-3">Command succeeded; for checks, no result was Warn or Fail. Help, list, and successful init also return 0.</td></tr>
              <tr><td className="px-4 py-3 font-mono text-text-primary">1</td><td className="px-4 py-3">Check failure</td><td className="px-4 py-3">At least one check returned Fail. This takes priority over warnings.</td></tr>
              <tr><td className="px-4 py-3 font-mono text-text-primary">2</td><td className="px-4 py-3">Warnings only</td><td className="px-4 py-3">Checks completed with one or more Warn results and no Fail results.</td></tr>
              <tr><td className="px-4 py-3 font-mono text-text-primary">3</td><td className="px-4 py-3">Command or execution error</td><td className="px-4 py-3">Usage/flag errors, config errors, unmatched filters, init or fix errors, and report-writing errors.</td></tr>
            </tbody>
          </table>
        </div>
        <p>This is the mapping returned by the current CLI implementation and described in the README and CHANGELOG. Exit code 2 is reserved for check warnings; usage and configuration errors return 3.</p>
      </Section>

      <Section id="check-results" title="How check results map to a code">
        <ul className="space-y-2">
          <li><strong className="text-text-primary">All checks pass:</strong> exit 0.</li>
          <li><strong className="text-text-primary">Warnings only:</strong> exit 2.</li>
          <li><strong className="text-text-primary">One or more failures:</strong> exit 1.</li>
          <li><strong className="text-text-primary">Warnings and failures together:</strong> exit 1; a failure takes priority.</li>
        </ul>
        <p>The result classifier scans all check results for Fail first, then Warn; if neither is present it returns 0. An empty result list also returns 0, so a config with no checks is treated as successful by the classifier.</p>
        <p>A check implementation panic is recovered by the runner and converted to a Fail result. That produces exit 1, not exit 3. Other CLI-level problems such as failing to load config or write a report return 3 directly.</p>
      </Section>

      <Section id="errors" title="Usage, configuration, and internal errors">
        <p>Invalid command flags and malformed flag values return 3. Running without a command or using an unknown command also returns 3. The <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">help</code> command and its <code className="font-mono text-sm">--help</code>/<code className="font-mono text-sm">-h</code> forms return 0.</p>
        <p>For <code className="font-mono text-sm">check</code> and <code className="font-mono text-sm">fix</code>, a missing default <code className="font-mono text-sm">vitals.yaml</code>, missing selected config, invalid YAML, invalid check configuration, or unknown check type returns 3. A non-empty <code className="font-mono text-sm">--only</code> filter that matches no configured checks also returns 3.</p>
        <p>Errors while creating or writing the init file and errors while applying fixes or writing the report return 3. For fix errors, the command still attempts a second check run and prints its report before returning 3. If the report itself cannot be written, fix returns 3 immediately.</p>
        <p>The general “internal error” label does not mean every unexpected problem is classified as 3: a panic inside an individual check is captured as a failed check and therefore returns 1. The CLI tests cover pass, warn, fail, failure-over-warning, no command, unknown command, invalid flag, and missing/invalid config. They do not directly test every init/fix/report-error path, CI or non-terminal fix refusal, or the empty-results behavior.</p>
      </Section>

      <Section id="fix" title="How vitals fix chooses its code">
        <p><code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">vitals fix</code> checks first, applies fixable operations, then checks again. If fix application returns an error, the final exit is 3 even if the second check run passes. If no fix error occurred, the exit is based on the second run&apos;s results using the same 0/1/2 classification as <code className="font-mono text-sm">vitals check</code>.</p>
        <p>Without <code className="font-mono text-sm">--yes</code>, fix refuses before loading config when <code className="font-mono text-sm">CI</code> is non-empty or stdin is not an interactive terminal; this returns 3. With <code className="font-mono text-sm">--yes</code>, it attempts supported fixes without prompting. See <Link href="/docs/commands" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Commands</Link> for fix options and confirmation behavior.</p>
      </Section>

      <Section id="shell" title="Inspect the status in a shell">
        <p>The special shell variable <code className="rounded bg-code-bg px-1.5 py-0.5 font-mono text-sm">$?</code> contains the status of the immediately preceding command. Save it before running another command, since later commands replace its value.</p>
        <CodeBlock language="bash">{"vitals check\nstatus=$?\nprintf 'Vitals exit code: %s\\n' \"$status\""}</CodeBlock>
        <p>Use a conditional when a script only needs to distinguish success from any non-zero result:</p>
        <CodeBlock language="bash">{"if vitals check --json; then\n  echo 'Vitals checks passed without warnings.'\nelse\n  status=$?\n  echo \"Vitals returned $status\" >&2\n  exit \"$status\"\nfi"}</CodeBlock>
        <p>For different actions for each result, inspect the saved code:</p>
        <CodeBlock language="bash">{"vitals check\nstatus=$?\ncase \"$status\" in\n  0) echo 'ready' ;;\n  1) echo 'check failures found' >&2 ;;\n  2) echo 'checks completed with warnings' >&2 ;;\n  3) echo 'Vitals could not complete the command' >&2 ;;\n  *) echo \"unexpected exit code: $status\" >&2 ;;\nesac\nexit \"$status\""}</CodeBlock>
        <p>Exit codes are useful in CI because a non-zero status can fail a job step, while scripts can handle warnings separately from failed checks and command errors. Keep the Vitals status as the shell step&apos;s status when you want CI to enforce it.</p>
      </Section>

      <Section id="discrepancy" title="Implementation note">
        <p>The mapping itself matches the README and CHANGELOG. There is one stale inline comment in <code className="font-mono text-sm">cmd/vitals/main.go</code>: the no-command branch says it exits with code 2, but the returned constant is <code className="font-mono text-sm">exitError</code>, whose value is 3. The CLI test confirms the no-command return is the error code. The documentation follows the returned value.</p>
        <p>For setup steps, start with <Link href="/docs/quick-start" className="font-medium text-text-primary underline decoration-accent underline-offset-4 hover:decoration-accent">Quick Start</Link>.</p>
      </Section>

      <nav aria-label="Related documentation" className="grid gap-3 border-t border-border-strong pt-6 sm:grid-cols-2">
        <Link href="/docs/commands" className="rounded-lg border border-border-strong p-4 transition-colors hover:bg-surface-hover">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">Related</span>
          <span className="mt-1 block font-semibold">← Commands</span>
        </Link>
        <Link href="/docs/quick-start" className="rounded-lg border border-border-strong p-4 transition-colors hover:bg-surface-hover">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">Related</span>
          <span className="mt-1 block font-semibold">Quick Start →</span>
        </Link>
      </nav>
    </article>
  );
}
