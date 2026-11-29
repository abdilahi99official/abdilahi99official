export default function AdminProjectLoading() {
  return (
    <div aria-busy="true" aria-label="Loading project" className="animate-pulse space-y-6">
      <span className="sr-only" role="status">Loading project editor</span>
      <div aria-hidden="true" className="h-9 w-56 rounded bg-muted" />
      <div aria-hidden="true" className="h-5 w-80 max-w-full rounded bg-muted" />
      <div aria-hidden="true" className="h-12 rounded-lg bg-muted" />
      <div aria-hidden="true" className="grid gap-4 lg:grid-cols-2">
        <div className="h-24 rounded-xl border border-border bg-card" />
        <div className="h-24 rounded-xl border border-border bg-card" />
        <div className="h-56 rounded-xl border border-border bg-card lg:col-span-2" />
      </div>
    </div>
  );
}
