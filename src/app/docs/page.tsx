
export default function DocsPage() {
  return (
    <article className="w-full">
      <p className="text-sm font-medium text-accent">Getting Started</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-text-primary">
        Introduction
      </h1>

      <p className="mt-4 text-lg leading-8 text-text-secondary">
        Vitals is a lightweight command-line tool that checks whether
        your development environment is ready to run a project.
      </p>

      <section className="mt-10 border-t border-border pt-8">
      <h2 className="text-2xl font-semibold text-text-primary">
        Why Vitals?
      </h2>

      <p className="mt-4 leading-7 text-text-secondary">
        Setting up a project can involve installing dependencies,
        configuring environment variables, checking services, and
        preparing files. Vitals helps you verify these requirements
        before you start working.
      </p>

      </section>
      <section className="mt-10 border-t border-border pt-8">
      <h2 className="text-2xl font-semibold text-text-primary">
        What can it check?
      </h2>

      <ul className="mt-4 list-disc space-y-2 pl-6 text-text-secondary">
        <li>Required binaries and tools.</li>
        <li>Docker availability.</li>
        <li>Environment variables.</li>
        <li>Required files and directories.</li>
        <li>Port availability.</li>
        <li>TCP service connectivity.</li>
        <li>Custom shell commands.</li>
      </ul>
      </section>
    </article>
  );
}
