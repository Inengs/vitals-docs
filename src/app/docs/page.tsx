
export default function DocsPage() {
  return (
    <article className="max-w-3xl">
      <h1 className="text-4xl font-bold tracking-tight">
        Introduction
      </h1>

      <p className="mt-4 text-lg text-gray-600">
        Vitals is a lightweight command-line tool that checks whether
        your development environment is ready to run a project.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">
        Why Vitals?
      </h2>

      <p className="mt-4 leading-7 text-gray-700">
        Setting up a project can involve installing dependencies,
        configuring environment variables, checking services, and
        preparing files. Vitals helps you verify these requirements
        before you start working.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">
        What can it check?
      </h2>

      <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">
        <li>Required binaries and tools.</li>
        <li>Docker availability.</li>
        <li>Environment variables.</li>
        <li>Required files and directories.</li>
        <li>Port availability.</li>
        <li>TCP service connectivity.</li>
        <li>Custom shell commands.</li>
      </ul>
    </article>
  );
}
