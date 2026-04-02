export default function IntroductionPage() {
  return (
    <div className="flex max-w-4xl flex-col gap-10 pb-12">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Introduction</h1>
        <p className="text-lg text-muted-foreground">
          Welcome to devdata.io, the open developer-focused JSON data library.
        </p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none">
        <p>
          devdata.io is a static, open, developer-focused JSON data library and documentation site designed to eliminate repetitive hardcoding and reduce time spent searching for common reference data during frontend and full-stack development.
        </p>

        <h3>Why does this exist?</h3>
        <p>
          The core idea is simple: if developers repeatedly need a piece of structured reference data, and the data is stable enough to publish as a public resource, then devdata.io should host it in a clean, searchable, versioned, and easy-to-consume format.
        </p>

        <h3>Features</h3>
        <ul>
          <li><strong>Static-first:</strong> Every public resource is a file that can be fetched with a normal HTTP GET request.</li>
          <li><strong>Stable & Predictable:</strong> Shapes do not change unexpectedly.</li>
          <li><strong>Simple to use:</strong> No keys, sessions, SDKs, or onboarding steps.</li>
          <li><strong>Well documented:</strong> Every dataset includes examples, schema notes, and guidance.</li>
        </ul>

        <h3>Quick Start</h3>
        <p>
          Just make a GET request to the dataset you need. For example, to get a list of all countries:
        </p>

        <div className="rounded-lg border bg-[#0d1117] text-[#c9d1d9] overflow-hidden my-4">
          <pre className="p-4 overflow-x-auto text-sm font-mono">
            <code>{`fetch('https://devdata.io/countries.json')
  .then(res => res.json())
  .then(data => console.log(data));`}</code>
          </pre>
        </div>

        <p>
          Check out the datasets in the sidebar to see what else is available.
        </p>
      </div>
    </div>
  );
}