import Link from "next/link";
import { PageShell } from "@/components/layouts/page-shell";
import { Section } from "@/components/layouts/section";
import { Heading } from "@/components/shared/typography/Heading";
import { Text } from "@/components/shared/typography/Text";
import { Button } from "@/components/ui/button";

export default function ProjectNotFound() {
  return (
    <PageShell>
      <Section spacing="lg" className="flex min-h-[55vh] flex-col items-center justify-center gap-5 text-center">
        <p className="text-sm font-semibold text-primary">404</p>
        <Heading as="h1" size="h1">Project not found</Heading>
        <Text tone="muted">This project may be unpublished or the address may be incorrect.</Text>
        <Button asChild variant="outline"><Link href="/projects">Back to projects</Link></Button>
      </Section>
    </PageShell>
  );
}
