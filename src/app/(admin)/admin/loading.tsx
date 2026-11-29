export default function AdminLoading() {
  return (
    <div aria-label="Loading admin page" className="animate-pulse space-y-6">
      <div className="h-9 w-56 rounded bg-muted" />
      <div className="h-5 w-80 max-w-full rounded bg-muted" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => <div key={index} className="h-32 rounded-xl border border-border bg-card" />)}
      </div>
      <div className="h-72 rounded-xl border border-border bg-card" />
    </div>
  );
}
