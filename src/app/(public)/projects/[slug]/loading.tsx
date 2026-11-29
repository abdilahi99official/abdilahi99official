import { PageShell } from "@/components/layouts/page-shell";

export default function ProjectDetailLoading() {
  return (
    <PageShell>
      <div aria-busy="true" aria-label="Loading project details" className="mx-auto max-w-5xl space-y-8 py-10">
        <span className="sr-only" role="status">Loading project details</span>
        <div aria-hidden="true" className="space-y-4">
          <div className="h-8 w-32 animate-pulse rounded bg-muted" />
          <div className="h-14 w-3/4 animate-pulse rounded bg-muted" />
          <div className="h-6 w-full max-w-2xl animate-pulse rounded bg-muted" />
          <div className="aspect-[16/7] animate-pulse rounded-2xl bg-muted" />
        </div>
        <div aria-hidden="true" className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="space-y-5">
            <div className="h-8 w-40 animate-pulse rounded bg-muted" />
            <div className="h-36 animate-pulse rounded-xl bg-muted" />
            <div className="h-36 animate-pulse rounded-xl bg-muted" />
          </div>
          <div className="hidden h-48 animate-pulse rounded-xl bg-muted lg:block" />
        </div>
      </div>
    </PageShell>
  );
}
