"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/ErrorState";

export default function ProjectsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 items-center px-4 py-20 sm:px-6">
      <ErrorState
        title="Projects could not be loaded"
        description="The project list is temporarily unavailable. Try loading it again."
        className="w-full"
        action={<Button onClick={reset}>Try again</Button>}
      />
    </main>
  );
}
