import Link from "next/link";
import { Button } from "@/components/ui/button";
import { datasets } from "@/lib/datasets";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-12">
      <section className="flex max-w-[980px] flex-col items-start gap-4 pt-8 md:pt-12">
        <Badge variant="secondary" className="px-3 py-1">v0.1.0 Released</Badge>
        <h1 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:leading-[1.1]">
          Static Reference Data <br className="hidden sm:block" />
          for Developers.
        </h1>
        <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
          devdata.io is an open, developer-focused JSON data library. Fetch common reference data instantly without authentication, rate limits, or backend logic.
        </p>
        <div className="flex w-full items-center gap-4 py-4 md:pb-10">
          <Link href="/docs/introduction">
            <Button size="lg" className="h-12 px-8">Get Started</Button>
          </Link>
          <Link href="https://github.com" target="_blank" rel="noreferrer">
            <Button size="lg" variant="outline" className="h-12 px-8">View on GitHub</Button>
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold tracking-tight">Available Datasets</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {datasets.map((ds) => (
            <Link href={ds.path} key={ds.id} className="group">
              <Card className="h-full transition-colors hover:bg-muted/50">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {ds.name}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">{ds.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm font-mono text-muted-foreground group-hover:text-foreground transition-colors">
                    GET /{ds.id.replace("-", "/")}.json
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
      
      <section className="flex flex-col gap-6 mt-8">
        <h2 className="text-2xl font-bold tracking-tight">Quick Fetch Example</h2>
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden">
          <div className="p-4 bg-muted/50 border-b font-mono text-sm">Fetch Countries Data</div>
          <pre className="p-4 overflow-x-auto text-sm font-mono bg-[#0d1117] text-[#c9d1d9]">
            <code dangerouslySetInnerHTML={{ __html: `// Browser fetch example
const response = await fetch('https://devdata.io/countries.json');
const countries = await response.json();

console.log(countries[0]);
/*
{
  "name": { "common": "United States", ... },
  "cca2": "US",
  "flag": "🇺🇸",
  ...
}
*/` }} />
          </pre>
        </div>
      </section>
    </div>
  );
}
