import { notFound } from "next/navigation";
import { datasets } from "@/lib/datasets";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, Terminal } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function generateStaticParams() {
  return datasets.map((ds) => ({
    slug: ds.id.split("/"),
  }));
}

export default async function DatasetPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const id = slug.join("/");
  const dataset = datasets.find((ds) => ds.id === id);

  if (!dataset) {
    notFound();
  }

  const endpointUrl = `https://devdata.io/${id}.json`;

  return (
    <div className="flex max-w-4xl flex-col gap-10 pb-12">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{dataset.name}</h1>
        <p className="text-lg text-muted-foreground">{dataset.description}</p>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">Endpoint</h2>
        <div className="flex items-center justify-between rounded-lg border bg-muted/50 p-4">
          <div className="flex items-center gap-2 font-mono text-sm">
            <Badge variant="outline" className="bg-background">GET</Badge>
            <span>{endpointUrl}</span>
          </div>
          <Button variant="ghost" size="icon" title="Copy URL">
            <Copy className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">Schema</h2>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">Field</TableHead>
                <TableHead className="w-[100px]">Type</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dataset.schema.map((s) => (
                <TableRow key={s.field}>
                  <TableCell className="font-mono text-sm">{s.field}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-mono">{s.type}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{s.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">Usage Example</h2>
        <div className="rounded-lg border bg-[#0d1117] text-[#c9d1d9] overflow-hidden">
          <div className="flex items-center border-b border-gray-800 bg-black/50 px-4 py-2">
            <Terminal className="h-4 w-4 mr-2" />
            <span className="text-xs font-medium uppercase tracking-wider text-gray-400">JavaScript</span>
          </div>
          <pre className="p-4 overflow-x-auto text-sm font-mono">
            <code>{dataset.exampleCode}</code>
          </pre>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">Sample Response</h2>
        <div className="rounded-lg border bg-[#0d1117] text-[#c9d1d9] overflow-hidden">
          <div className="flex items-center border-b border-gray-800 bg-black/50 px-4 py-2">
            <span className="text-xs font-medium uppercase tracking-wider text-gray-400">JSON</span>
          </div>
          <pre className="p-4 overflow-x-auto text-sm font-mono">
            <code>{dataset.exampleResponse}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
