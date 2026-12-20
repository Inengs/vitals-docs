import Link from "next/link";

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="mt-4 overflow-x-auto rounded-lg border border-gray-800 bg-gray-950 px-4 py-3 text-sm leading-6 text-gray-100">
      <code className="font-mono">{children}</code>
    </pre>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-gray-200 pt-8">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-4 space-y-4 leading-7 text-gray-700">{children}</div>
    </section>
  );
}

export default function InstallationPage() {
  return (
    <article className="mx-auto w-full max-w-3xl space-y-10 pb-12">
      <header className="pb-2">
        <p className="text-sm font-medium text-gray-500">Getting Started</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">Installation</h1>
        <p className="mt-4 text-lg leading-8 text-gray-600">
          Install Vitals on macOS, Linux, or Windows with Go or a prebuilt release binary, then check that the CLI is ready to use.
        </p>
      </header>

      <Section id="prerequisites" title="Prerequisites">
        <p>Go is required only when installing from source with <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm">go install</code>. Prebuilt binaries run without Go.</p>
      </Section>

      <Section id="go-install" title="Install using Go">
        <p>Install the current documented release with Go:</p>
        <CodeBlock>{"go install github.com/Inengs/vitals/cmd/vitals@v0.1.0"}</CodeBlock>
        <p>This downloads the Vitals module and builds the <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm">vitals</code> executable. Go places installed commands in its binary directory (usually <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm">$GOPATH/bin</code>, or <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm">$HOME/go/bin</code> by default). Make sure that directory is on your system <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm">PATH</code>.</p>
      </Section>

      <Section id="prebuilt" title="Install using a prebuilt binary">
        <p>Open the <a className="font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900" href="https://github.com/Inengs/vitals/releases">Vitals Releases</a> page and choose an asset for your operating system and CPU architecture:</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          <li className="rounded-md border border-gray-200 px-3 py-2"><strong>macOS · Intel</strong><span className="block text-sm text-gray-600">x86-64 / AMD64</span></li>
          <li className="rounded-md border border-gray-200 px-3 py-2"><strong>macOS · Apple Silicon</strong><span className="block text-sm text-gray-600">ARM64</span></li>
          <li className="rounded-md border border-gray-200 px-3 py-2"><strong>Linux</strong><span className="block text-sm text-gray-600">AMD64 or ARM64</span></li>
          <li className="rounded-md border border-gray-200 px-3 py-2"><strong>Windows</strong><span className="block text-sm text-gray-600">AMD64 or ARM64</span></li>
        </ul>
        <p>Download the matching archive from the release’s Assets list, extract it, and place the executable in a directory on your <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm">PATH</code>. Asset names and archive formats are listed on each release; use those details rather than guessing from your platform.</p>
      </Section>

      <Section id="verify" title="Verify installation">
        <p>List the check types available in Vitals:</p>
        <CodeBlock>{"vitals list"}</CodeBlock>
        <p>To run checks configured in the current project’s <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm">vitals.yaml</code>, run:</p>
        <CodeBlock>{"vitals check"}</CodeBlock>
      </Section>

      <Section id="update" title="Updating Vitals">
        <p>To install the latest version with Go, run:</p>
        <CodeBlock>{"go install github.com/Inengs/vitals/cmd/vitals@latest"}</CodeBlock>
        <p>If you installed a binary, download the latest platform- and architecture-matched asset from <a className="font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900" href="https://github.com/Inengs/vitals/releases">GitHub Releases</a> and replace your existing executable.</p>
      </Section>

      <Section id="troubleshooting" title="Troubleshooting">
        <ul className="space-y-3">
          <li><strong className="text-gray-900">“vitals: command not found”</strong> — confirm the install directory is on <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm">PATH</code>, then open a new terminal or refresh its shell configuration.</li>
          <li><strong className="text-gray-900">Executable not found in PATH</strong> — locate the downloaded or Go-installed executable and add its containing directory to <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm">PATH</code>.</li>
          <li><strong className="text-gray-900">Permission denied on macOS or Linux</strong> — ensure the extracted executable has permission to run, then try again.</li>
          <li><strong className="text-gray-900">Wrong architecture</strong> — download the asset matching both your OS and CPU architecture (for example, AMD64 versus ARM64) and replace the mismatched file.</li>
        </ul>
      </Section>

      <nav aria-label="Next documentation" className="grid gap-3 border-t border-gray-200 pt-6 sm:grid-cols-2">
        <Link href="/docs/quick-start" className="rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-500">Next</span>
          <span className="mt-1 block font-semibold">Quick Start →</span>
        </Link>
        <Link href="/docs/configuration" className="rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-500">Learn more</span>
          <span className="mt-1 block font-semibold">Configuration File →</span>
        </Link>
      </nav>
    </article>
  );
}
