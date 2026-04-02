import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-50">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2v20" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight">DevData</span>
          </div>
          <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <Link
              href="/docs"
              className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
            >
              Docs
            </Link>
            <Link
              href="/api"
              className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
            >
              API Reference
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 sm:pt-32 sm:pb-40 lg:pb-48">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="mx-auto max-w-4xl font-extrabold text-5xl tracking-tight sm:text-7xl">
              Mock data for developers,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-500">
                instantly.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400 sm:text-xl">
              DevData provides a robust, fast, and reliable mock API to accelerate your frontend development. No registration or API keys required.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/docs"
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full bg-zinc-900 px-8 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Read the Docs
              </Link>
              <Link
                href="/api"
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full border border-zinc-200 bg-white px-8 text-sm font-medium text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
              >
                Explore API
              </Link>
            </div>
          </div>
        </section>

        {/* Demo Section */}
        <section className="py-20 bg-white dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Try it right now
                </h2>
                <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
                  Run this code in your terminal or browser console to fetch a list of users. DevData responds in milliseconds.
                </p>
                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">Lightning Fast</h3>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Powered by Next.js and deployed on edge networks.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">Reliable & Secure</h3>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Always available with consistent response schemas.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Code Snippet */}
              <div className="relative rounded-2xl bg-zinc-950 p-6 shadow-2xl shadow-zinc-900/20 ring-1 ring-white/10">
                <div className="absolute top-4 left-4 flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500"></div>
                </div>
                <div className="mt-6 font-mono text-sm">
                  <div className="text-zinc-400 mb-2">// Fetch a list of users</div>
                  <div className="text-indigo-400">fetch<span className="text-zinc-300">(&apos;https://devdata.io/api/users&apos;)</span></div>
                  <div className="text-zinc-300 ml-4">.then<span className="text-zinc-300">(res {`=>`} res.json())</span></div>
                  <div className="text-zinc-300 ml-4">.then<span className="text-zinc-300">(console.log);</span></div>
                  
                  <div className="text-zinc-400 mt-6 mb-2">{"// Output"}</div>
                  <div className="text-zinc-300">
                    <span className="text-zinc-500">[</span><br/>
                    <span className="text-zinc-500">  {`{`}</span><br/>
                    <span className="text-cyan-400">    "id"</span><span className="text-zinc-300">: </span><span className="text-green-400">1</span>,<br/>
                    <span className="text-cyan-400">    "name"</span><span className="text-zinc-300">: </span><span className="text-yellow-300">"Alice Smith"</span>,<br/>
                    <span className="text-cyan-400">    "email"</span><span className="text-zinc-300">: </span><span className="text-yellow-300">"alice@example.com"</span><br/>
                    <span className="text-zinc-500">  {`}`}</span>,<br/>
                    <span className="text-zinc-500">  ...</span><br/>
                    <span className="text-zinc-500">]</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 sm:py-32">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need</h2>
              <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
                A complete set of resources available for testing, prototyping, and building your next big thing.
              </p>
            </div>
            
            <div className="mx-auto mt-16 max-w-5xl grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { name: 'Users', desc: 'Mock user profiles with avatars and contact info.', path: '/api/users' },
                { name: 'Posts', desc: 'Blog posts and articles with comments.', path: '/api/posts' },
                { name: 'Products', desc: 'E-commerce items with prices and reviews.', path: '/api/products' },
                { name: 'Todos', desc: 'Simple task lists for to-do applications.', path: '/api/todos' },
                { name: 'Images', desc: 'Placeholder images in various sizes.', path: '/api/images' },
                { name: 'Auth', desc: 'Mock JWT authentication endpoints.', path: '/api/auth' },
              ].map((feature) => (
                <div key={feature.name} className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900/50 transition-shadow hover:shadow-md">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{feature.name}</h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 flex-1">{feature.desc}</p>
                  <div className="mt-6">
                    <Link href={feature.path} className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
                      {feature.path} &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 py-12">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <span className="font-semibold text-zinc-900 dark:text-zinc-50">DevData</span>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} DevData. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <Link href="/docs" className="hover:text-zinc-900 dark:hover:text-zinc-50">Docs</Link>
            <Link href="/api" className="hover:text-zinc-900 dark:hover:text-zinc-50">API</Link>
            <Link href="/privacy" className="hover:text-zinc-900 dark:hover:text-zinc-50">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
