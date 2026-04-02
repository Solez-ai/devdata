import Link from 'next/link';

export const metadata = {
  title: 'Documentation',
  description: 'Learn how to use our platform.',
};

export default function DocsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <span className="h-6 w-6 rounded-md bg-blue-600"></span>
              <span>Platform</span>
            </Link>
            <nav className="hidden md:flex gap-6 text-sm font-medium">
              <Link href="/docs" className="text-blue-600 dark:text-blue-400">Documentation</Link>
              <Link href="/api" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">API Reference</Link>
              <Link href="/blog" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Blog</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            {/* Search Placeholder */}
            <div className="hidden sm:block">
              <button className="flex h-9 w-64 items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 text-sm text-zinc-500 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M16.65 16.65A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z" />
                </svg>
                <span>Search documentation...</span>
                <kbd className="ml-auto rounded bg-zinc-200 px-1.5 py-0.5 text-xs font-sans dark:bg-zinc-800">⌘K</kbd>
              </button>
            </div>
            {/* Mobile Menu Toggle (Visual only) */}
            <button className="md:hidden p-2 text-zinc-600 dark:text-zinc-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="container mx-auto flex-1 items-start px-4 sm:px-6 lg:px-8 md:grid md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)_200px] gap-6 lg:gap-10">
        
        {/* Left Sidebar */}
        <aside className="fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 overflow-y-auto md:sticky md:block">
          <div className="py-6 pr-6">
            <div className="flex flex-col gap-6">
              <div>
                <h4 className="mb-2 rounded-md px-2 py-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Getting Started</h4>
                <div className="grid grid-flow-row auto-rows-max text-sm">
                  <Link href="/docs/introduction" className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 text-blue-600 hover:underline dark:text-blue-400">Introduction</Link>
                  <Link href="/docs/installation" className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 text-zinc-600 hover:underline dark:text-zinc-400">Installation</Link>
                  <Link href="/docs/quickstart" className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 text-zinc-600 hover:underline dark:text-zinc-400">Quick Start</Link>
                </div>
              </div>
              <div>
                <h4 className="mb-2 rounded-md px-2 py-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Core Concepts</h4>
                <div className="grid grid-flow-row auto-rows-max text-sm">
                  <Link href="/docs/routing" className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 text-zinc-600 hover:underline dark:text-zinc-400">Routing</Link>
                  <Link href="/docs/data-fetching" className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 text-zinc-600 hover:underline dark:text-zinc-400">Data Fetching</Link>
                  <Link href="/docs/rendering" className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 text-zinc-600 hover:underline dark:text-zinc-400">Rendering</Link>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="relative py-6 lg:gap-10 lg:py-8">
          <div className="mx-auto w-full min-w-0">
            {/* Breadcrumb */}
            <div className="mb-4 flex items-center space-x-1 text-sm text-zinc-500 dark:text-zinc-400">
              <Link href="/docs" className="hover:text-zinc-900 dark:hover:text-zinc-50">Docs</Link>
              <span>/</span>
              <span className="text-zinc-900 dark:text-zinc-50">Getting Started</span>
              <span>/</span>
              <span className="text-zinc-900 dark:text-zinc-50 font-medium">Introduction</span>
            </div>

            <div className="space-y-2">
              <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">Introduction</h1>
              <p className="text-lg text-zinc-600 dark:text-zinc-400">
                Welcome to the official documentation. Learn how to build scalable and performant applications using our platform.
              </p>
            </div>

            <div className="pb-12 pt-8 max-w-none">
              <h2 id="what-is-it" className="scroll-m-20 border-b border-zinc-200 dark:border-zinc-800 pb-2 text-2xl font-semibold tracking-tight mt-10 first:mt-0">What is this platform?</h2>
              <p className="leading-7 mt-4 text-zinc-700 dark:text-zinc-300">
                Our platform provides a comprehensive suite of tools and APIs to help developers create modern web applications faster. It handles the heavy lifting of infrastructure, routing, and deployment so you can focus on writing code.
              </p>
              
              <h3 id="key-features" className="scroll-m-20 text-xl font-semibold tracking-tight mt-8 mb-4">Key Features</h3>
              <ul className="my-6 ml-6 list-disc [&>li]:mt-2 text-zinc-700 dark:text-zinc-300">
                <li><strong className="text-zinc-900 dark:text-zinc-50">Blazing Fast:</strong> Built on modern web standards to ensure optimal performance.</li>
                <li><strong className="text-zinc-900 dark:text-zinc-50">Developer Experience:</strong> Intuitive APIs and comprehensive tooling.</li>
                <li><strong className="text-zinc-900 dark:text-zinc-50">Scalable:</strong> Designed to grow with your application from day one.</li>
              </ul>

              <h2 id="quick-example" className="scroll-m-20 border-b border-zinc-200 dark:border-zinc-800 pb-2 text-2xl font-semibold tracking-tight mt-10">Quick Example</h2>
              <p className="leading-7 mt-4 text-zinc-700 dark:text-zinc-300">
                Here is a simple example to get you started:
              </p>
              <div className="my-6 overflow-hidden rounded-lg bg-zinc-950 dark:bg-zinc-900">
                <div className="flex items-center justify-between bg-zinc-800 px-4 py-2 text-xs text-zinc-400">
                  <span>example.js</span>
                  <button className="hover:text-zinc-200 transition-colors">Copy</button>
                </div>
                <pre className="p-4 overflow-x-auto text-sm text-zinc-50 font-mono">
                  <code>{`import { createClient } from '@platform/client';

const client = createClient({
  apiKey: process.env.API_KEY,
});

async function main() {
  const data = await client.users.list();
  console.log(data);
}

main();`}</code>
                </pre>
              </div>
            </div>

            {/* Next/Prev Navigation */}
            <div className="flex flex-row items-center justify-between mt-8 border-t border-zinc-200 pt-8 dark:border-zinc-800">
              <div className="flex flex-col">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">Previous</span>
                <Link href="/" className="font-medium text-blue-600 hover:underline dark:text-blue-400">Home</Link>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">Next</span>
                <Link href="/docs/installation" className="font-medium text-blue-600 hover:underline dark:text-blue-400">Installation</Link>
              </div>
            </div>
          </div>
        </main>

        {/* Right Sidebar (Table of Contents) */}
        <aside className="hidden text-sm xl:block">
          <div className="sticky top-16 -mt-10 pt-4">
            <div className="pb-10 pt-4">
              <div className="space-y-2">
                <p className="font-medium text-zinc-900 dark:text-zinc-50">On This Page</p>
                <ul className="m-0 list-none text-zinc-600 dark:text-zinc-400">
                  <li className="mt-0 pt-2">
                    <a href="#what-is-it" className="inline-block text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">What is this platform?</a>
                  </li>
                  <li className="mt-0 pt-2 pl-4">
                    <a href="#key-features" className="inline-block hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">Key Features</a>
                  </li>
                  <li className="mt-0 pt-2">
                    <a href="#quick-example" className="inline-block hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">Quick Example</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}
