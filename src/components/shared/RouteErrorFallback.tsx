"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/ErrorState";

type RouteErrorAudience = "public" | "admin" | "auth";

type RouteErrorFallbackProps = {
  audience: RouteErrorAudience;
  retry: () => void;
};

const messages: Record<RouteErrorAudience, { title: string; description: string }> = {
  public: {
    title: "This page is unavailable",
    description: "We could not load this page right now. Please try again in a moment.",
  },
  admin: {
    title: "The admin workspace could not be loaded",
    description: "This admin view is temporarily unavailable. Try again, or return to the dashboard.",
  },
  auth: {
    title: "Sign in is temporarily unavailable",
    description: "We could not load the sign-in page. Please try again in a moment.",
  },
};

/** Displays a safe, audience-specific fallback without rendering exception details. */
export function RouteErrorFallback({ audience, retry }: RouteErrorFallbackProps) {
  const { title, description } = messages[audience];
  const returnHref = audience === "admin" ? "/admin" : "/";
  const returnLabel = audience === "admin" ? "Back to dashboard" : "Return home";
  const content = (
    <ErrorState
      title={title}
      description={description}
      className="w-full"
      action={
        <div className="flex flex-wrap justify-center gap-2">
          <Button onClick={retry}>Try again</Button>
          <Button asChild variant="outline">
            <Link href={returnHref}>{returnLabel}</Link>
          </Button>
        </div>
      }
    />
  );

  const className = "mx-auto flex min-h-[50vh] w-full max-w-3xl flex-1 items-center px-4 py-16 sm:px-6";
  return audience === "admin"
    ? <section aria-label="Admin page error" className={className}>{content}</section>
    : <main aria-label="Page error" className={className}>{content}</main>;
}
