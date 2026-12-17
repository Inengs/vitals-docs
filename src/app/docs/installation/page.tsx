
export default function InstallationPage() {
  return (
    <article className="max-w-3xl">
      <h1 className="text-4xl font-bold tracking-tight">
        Installation
      </h1>

      <p className="mt-4 text-lg leading-8 text-gray-600">
        Install Vitals on your machine to start checking whether
        your development environment is ready for a project.
      </p>

      {/* Requirements */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">
          Requirements
        </h2>

        <p className="mt-4 leading-7 text-gray-700">
          Before installing Vitals, make sure you have the following:
        </p>

        <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">
          <li>Go installed on your machine.</li>
          <li>Git installed on your machine.</li>
          <li>A terminal or command-line interface.</li>
        </ul>
      </section>

      {/* Clone repository */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">
          Clone the repository
        </h2>

        <p className="mt-4 leading-7 text-gray-700">
          Clone the Vitals repository from GitHub:
        </p>

        <pre className="mt-4 overflow-x-auto rounded-lg bg-gray-950 p-4 text-sm text-gray-100">
          <code>
            git clone https://github.com/Inengs/vitals.git
            {"\n"}cd vitals
          </code>
        </pre>
      </section>

      {/* Build */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">
          Build Vitals
        </h2>

        <p className="mt-4 leading-7 text-gray-700">
          Build the CLI executable using Go:
        </p>

        <pre className="mt-4 overflow-x-auto rounded-lg bg-gray-950 p-4 text-sm text-gray-100">
          <code>
            go build -o vitals ./cmd/vitals
          </code>
        </pre>
      </section>

      {/* Verify */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">
          Verify installation
        </h2>

        <p className="mt-4 leading-7 text-gray-700">
          Run the following command to confirm that Vitals works:
        </p>

        <pre className="mt-4 overflow-x-auto rounded-lg bg-gray-950 p-4 text-sm text-gray-100">
          <code>
            ./vitals list
          </code>
        </pre>

        <p className="mt-4 leading-7 text-gray-700">
          You should see the available check types registered in Vitals.
        </p>
      </section>

      {/* Next */}
      <section className="mt-12 rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold">
          Next step
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          Once Vitals is installed, continue to the Quick Start guide
          to configure your first project checks.
        </p>
      </section>
    </article>
  );
}
