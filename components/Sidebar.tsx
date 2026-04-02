"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { datasets } from "@/lib/datasets";
import { ScrollArea } from "@/components/ui/scroll-area";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 overflow-y-auto border-r py-6 pr-2 md:sticky md:block lg:py-8">
      <ScrollArea className="h-full px-6 lg:px-8">
        <div className="w-full">
          <div className="pb-4">
            <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold">Getting Started</h4>
            <div className="grid grid-flow-row auto-rows-max text-sm">
              <Link href="/docs/introduction" className={cn("group flex w-full items-center rounded-md border border-transparent px-2 py-1 text-muted-foreground hover:underline", pathname === "/docs/introduction" ? "font-medium text-foreground" : "")}>
                Introduction
              </Link>
            </div>
          </div>
          <div className="pb-4">
            <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold">Datasets</h4>
            <div className="grid grid-flow-row auto-rows-max text-sm">
              {datasets.map((dataset) => (
                <Link
                  key={dataset.id}
                  href={dataset.path}
                  className={cn(
                    "group flex w-full items-center rounded-md border border-transparent px-2 py-1 text-muted-foreground hover:underline",
                    pathname === dataset.path ? "font-medium text-foreground" : ""
                  )}
                >
                  {dataset.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
}
