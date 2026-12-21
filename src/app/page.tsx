import Link from "next/link";
import Logo from "@/components/Logo";
import DownloadSection from "@/components/DownloadSection";

const features = [
  { icon: "⌘", title: "Binary Checks", text: "Verify required tools are installed and meet version requirements." },
  { icon: "$_", title: "Environment Checks", text: "Validate required environment variables and inspect .env files." },
  { icon: "◇", title: "Docker Checks", text: "Confirm Docker is installed and the daemon is available." },
  { icon: "↗", title: "Port Checks", text: "Check whether required development ports are available." },
  { icon: "⇄", title: "Service Checks", text: "Verify that remote or local TCP services are reachable." },
  { icon: "⌁", title: "Custom Commands", text: "Run configured commands and inspect their results." },
];

function Arrow() {
  return <span aria-hidden="true"> →</span>;
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-text-primary">
      <section className="relative isolate overflow-hidden border-b border-border px-5 pb-20 pt-20 sm:pb-24 sm:pt-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[27rem] bg-[image:var(--hero-glow)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 opacity-30 [background-image:var(--hero-lines)] [background-size:460px_54px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 font-mono text-xs font-medium uppercase tracking-[.24em] text-accent">Environment checks for developers</p>
          <h1 className="mx-auto max-w-4xl text-4xl font-medium leading-[1.12] tracking-tight sm:text-6xl sm:leading-[1.08] md:text-7xl">
            Your development environment, <span className="text-accent">verified.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            Vitals checks your project&apos;s dependencies, configuration, files, ports, and services so you can identify environment issues before they slow you down.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/docs/installation" className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-7 font-mono text-sm font-semibold tracking-wide text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring">GET STARTED<Arrow /></Link>
            <a href="https://github.com/Inengs/vitals" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border border-border-strong px-7 font-mono text-sm font-semibold tracking-wide text-text-secondary transition-colors hover:border-accent hover:bg-accent-hover/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring">VIEW ON GITHUB<Arrow /></a>
          </div>
          <p className="mt-5 text-sm text-text-muted">Lightweight. Fast. Developer-focused.</p>
        </div>
      </section>

      <DownloadSection />

      <section aria-label="Vitals capabilities" className="mx-auto grid max-w-6xl gap-4 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:py-20">
        {features.map((feature) => (
          <article key={feature.title} className="group min-h-44 border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent hover:bg-accent-hover/[0.035] sm:p-7">
            <span aria-hidden="true" className="font-mono text-xl text-accent">{feature.icon}</span>
            <h2 className="mt-5 text-lg font-medium tracking-tight">{feature.title}</h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">{feature.text}</p>
          </article>
        ))}
      </section>

      <section className="border-y border-border bg-surface px-5 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.2em] text-accent">A simple workflow</p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">Know what your project needs.</h2>
            <p className="mt-4 max-w-lg leading-7 text-text-secondary">Define the environment your project expects, run the checks from your terminal, and see what needs attention before you start building.</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-3">
            {[{ n: "01", title: "Configure", text: "Define project checks in vitals.yaml." }, { n: "02", title: "Run", text: "Execute vitals check from your terminal." }, { n: "03", title: "Identify", text: "Review results and resolve what needs attention." }].map((step) => (
              <li key={step.n} className="border border-border p-5">
                <span className="font-mono text-xs text-accent">{step.n}</span>
                <h3 className="mt-4 font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[.2em] text-accent">From your terminal</p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">Catch setup gaps early.</h2>
          <p className="mt-4 max-w-lg leading-7 text-text-secondary">Vitals helps surface missing dependencies and configuration issues with a quick, readable check. Example output can vary with your project configuration.</p>
        </div>
        <pre className="overflow-x-auto rounded-lg border border-border bg-code-bg p-5 text-sm leading-7 text-code-fg shadow-[var(--shadow)] sm:p-7"><code><span className="text-text-muted">$</span> vitals check{"\n\n"}<span className="text-text-primary">Vitals Check</span>{"\n\n"}<span className="text-accent">[PASS]</span> go: installed{"\n"}<span className="text-accent">[PASS]</span> docker: installed{"\n"}<span className="text-accent">[PASS]</span> DATABASE_URL: set{"\n"}<span className="text-accent">[WARN]</span> redis: service unreachable</code></pre>
      </section>

      <section className="mx-5 mb-16 border border-border bg-surface px-6 py-12 text-center sm:mx-auto sm:mb-20 sm:max-w-6xl sm:px-10">
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Ready to check your environment?</h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-text-secondary">Get Vitals running in your project and catch environment issues early.</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/docs/installation" className="rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground transition-colors hover:bg-accent-hover">Read the Installation Guide<Arrow /></Link>
          <Link href="/docs" className="rounded-full border border-border-strong px-6 py-3 font-medium text-text-primary transition-colors hover:border-accent hover:bg-accent-hover/5">Explore Documentation<Arrow /></Link>
        </div>
      </section>

      <footer className="border-t border-border px-5 py-7">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2"><Logo className="text-accent" /><span className="font-semibold tracking-wide text-text-secondary">Vitals</span><span className="ml-1">An open-source developer environment checker.</span></div>
          <nav aria-label="Footer" className="flex gap-5"><Link className="transition-colors hover:text-text-primary" href="/docs">Documentation</Link><a className="transition-colors hover:text-text-primary" href="https://github.com/Inengs/vitals" target="_blank" rel="noopener noreferrer">GitHub</a></nav>
        </div>
      </footer>
    </main>
  );
}
