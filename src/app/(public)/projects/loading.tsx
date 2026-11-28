import { PageShell } from "@/components/layouts/page-shell";
import { Section } from "@/components/layouts/section";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function ProjectsLoading() {
  return (
    <PageShell>
      <Section spacing="lg" className="flex min-h-[50vh] items-center justify-center">
        <LoadingSpinner size="lg" label="Loading the projects page" />
      </Section>
    </PageShell>
  );
}
