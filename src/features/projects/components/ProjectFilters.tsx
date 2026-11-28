"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

type ProjectFiltersProps = {
  technologies: string[];
  initialQuery: string;
  initialTechnology: string;
  initialSort: string;
  resultCount: number;
};

/** URL-backed controls keep filterable results shareable and server-rendered. */
export function ProjectFilters({
  technologies,
  initialQuery,
  initialTechnology,
  initialSort,
  resultCount,
}: ProjectFiltersProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [technology, setTechnology] = useState(initialTechnology);
  const [sort, setSort] = useState(initialSort);
  const [isPending, startTransition] = useTransition();

  function submitFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (technology) params.set("technology", technology);
    if (sort !== "newest") params.set("sort", sort);

    const search = params.toString();
    startTransition(() => router.push(search ? `/projects?${search}` : "/projects"));
  }

  return (
    <form action="/projects" method="get" onSubmit={submitFilters} className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-[minmax(12rem,1fr)_12rem_10rem_auto]">
        <label className="sr-only" htmlFor="project-search">Search projects</label>
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="project-search"
            name="q"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects"
            className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <label className="sr-only" htmlFor="technology-filter">Filter by technology</label>
        <select
          id="technology-filter"
          name="technology"
          value={technology}
          onChange={(event) => setTechnology(event.target.value)}
          className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">All technologies</option>
          {technologies.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <label className="sr-only" htmlFor="project-sort">Sort projects</label>
        <select
          id="project-sort"
          name="sort"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="featured">Featured</option>
        </select>
        <Button type="submit" disabled={isPending} className="gap-2">
          {isPending ? <LoadingSpinner size="sm" label="Updating project results" /> : null}
          {isPending ? "Updating" : "Search"}
        </Button>
      </div>
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {isPending ? "Updating project results…" : `${resultCount} ${resultCount === 1 ? "project" : "projects"}`}
      </p>
    </form>
  );
}
