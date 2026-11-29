import "dotenv/config";

import type { Prisma } from "../src/generated/prisma/client";
import { prisma } from "../src/lib/db/prisma";

const projects = [
  {
    title: "Developer OS",
    slug: "developer-os",
    shortDescription: "A content platform for managing and publishing a developer portfolio.",
    description:
      "Developer OS brings a public engineering portfolio and a focused project CMS into one application. The public site presents selected work and case studies, while the protected workspace lets an administrator draft, review, and publish project content.",
    architecture:
      "Built with the Next.js App Router, React Server Components, strict TypeScript, Tailwind CSS, and a reusable component system. Prisma repositories isolate PostgreSQL queries from project services, and Better Auth protects administrator routes and actions.",
    problem:
      "Portfolio content often ends up split between hard-coded pages, external writing tools, and scattered project notes. Keeping public details accurate then requires changes across several places.",
    solution:
      "A single project model powers both the public case studies and the CMS. Administrators can draft and edit a project once, preview it, and publish it when it is ready.",
    lessonsLearned:
      "Separating persistence, business rules, and presentation keeps the CMS easier to extend. Server-side authorization must also be enforced at every mutation boundary, not only in the admin layout.",
    featured: true,
    status: "PUBLISHED",
    technologies: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Better Auth"],
    githubUrl: "https://github.com/example/developer-os",
    liveUrl: "https://developer-os.example.com",
    coverImage: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80",
    ],
    seoTitle: "Developer OS Portfolio and Project CMS",
    seoDescription:
      "A full-stack portfolio platform with a protected project CMS, reusable design system, and public engineering case studies.",
    ogImage: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
    canonicalUrl: "https://developer-os.example.com/projects/developer-os",
  },
  {
    title: "Service Health Observatory",
    slug: "service-health-observatory",
    shortDescription: "An operations dashboard for understanding service health and incident trends.",
    description:
      "Service Health Observatory collects service checks and incident events into a compact operational view. Teams can review current availability, compare recent response times, and inspect a timeline of incidents without switching between separate monitoring screens.",
    architecture:
      "The interface is organized around typed service and incident records. Server-rendered summary pages load the latest state, while small client components handle time-range selection and chart interactions.",
    problem:
      "On-call engineers need a quick way to distinguish an isolated alert from a broader reliability issue, especially when status and incident history are spread across several tools.",
    solution:
      "A unified service overview combines current checks, response-time history, and incident annotations so an engineer can identify affected services and recent changes at a glance.",
    lessonsLearned:
      "Operational views are most useful when they make freshness and gaps in the underlying data visible. Summaries should link directly to the events that produced them.",
    featured: true,
    status: "PUBLISHED",
    technologies: ["TypeScript", "React", "PostgreSQL", "Recharts", "Vitest"],
    githubUrl: "https://github.com/example/service-health-observatory",
    liveUrl: "https://observatory.example.com",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Service Health Observatory | Reliability Dashboard",
    seoDescription:
      "A service reliability dashboard for reviewing availability, response times, and incident history in one place.",
    ogImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    canonicalUrl: "https://observatory.example.com/projects/service-health-observatory",
  },
  {
    title: "Accessible Component Audit Kit",
    slug: "accessible-component-audit-kit",
    shortDescription: "A repeatable audit workflow for finding accessibility issues in shared UI components.",
    description:
      "The Accessible Component Audit Kit helps product teams review their shared interface components against practical keyboard, focus, semantics, and contrast checks. Each audit produces a prioritized report with reproduction steps and suggested verification criteria.",
    architecture:
      "A small TypeScript rules engine evaluates structured audit results, while a React interface groups findings by component and severity. The rules are kept independent from the UI so they can also run in CI.",
    problem:
      "Accessibility reviews are often performed page by page, which makes recurring component-level defects easy to miss and fixes difficult to track across a product.",
    solution:
      "The kit standardizes review steps for shared components and records actionable findings with a clear owner, severity, and retest checklist.",
    lessonsLearned:
      "Automated checks are useful for consistency, but keyboard and assistive-technology behavior still needs human review. Reports should guide that review rather than imply full conformance.",
    featured: false,
    status: "PUBLISHED",
    technologies: ["React", "TypeScript", "Playwright", "axe-core", "ARIA"],
    githubUrl: "https://github.com/example/accessible-component-audit-kit",
    liveUrl: "https://audit-kit.example.com",
    coverImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Accessible Component Audit Kit",
    seoDescription:
      "A practical toolkit for reviewing keyboard access, focus behavior, semantics, and contrast in shared UI components.",
    ogImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    canonicalUrl: "https://audit-kit.example.com/projects/accessible-component-audit-kit",
  },
  {
    title: "Field Notes API",
    slug: "field-notes-api",
    shortDescription: "A draft service for organizing research notes with tags and lightweight search.",
    description:
      "Field Notes API is a small content service for collecting observations during research and field work. Notes can be tagged, searched, and exported so teams can move from raw observations to shared findings.",
    architecture:
      "The planned service uses a versioned REST API, PostgreSQL full-text search, and schema-validated request and response types. The current work is focused on the data model and API contract.",
    problem:
      "Research notes captured in documents and chat are hard to search later and lose useful context when they are shared outside the original team.",
    solution:
      "A structured note record keeps the observation, tags, source, and capture time together, with search and export designed into the API from the start.",
    lessonsLearned:
      "The API should preserve the original wording and source metadata so later summaries remain traceable to the observation.",
    featured: false,
    status: "DRAFT",
    technologies: ["Node.js", "TypeScript", "PostgreSQL", "Zod", "OpenAPI"],
    githubUrl: "https://github.com/example/field-notes-api",
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Field Notes API | Research Notes Service",
    seoDescription:
      "A draft API project for organizing searchable research observations with tags, source context, and export support.",
  },
  {
    title: "Team Workspace Refresh",
    slug: "team-workspace-refresh",
    shortDescription: "A draft redesign of a team workspace focused on clearer navigation and task ownership.",
    description:
      "Team Workspace Refresh explores a simpler way to organize shared work across projects. The concept brings project status, recent activity, and ownership into a consistent workspace that adapts from desktop to mobile.",
    architecture:
      "The prototype uses composable React layouts and a token-based visual system. Navigation, workspace data, and project views are modeled separately to support future role-specific experiences.",
    problem:
      "The existing workspace required users to move between several screens to understand who owned a task and what had changed recently.",
    solution:
      "A unified overview groups work by project and makes owners, status, and activity visible without hiding important actions in secondary menus.",
    lessonsLearned:
      "Navigation changes should be tested with real workflows and keyboard users before the information architecture is treated as final.",
    featured: false,
    status: "DRAFT",
    technologies: ["Next.js", "React", "Tailwind CSS", "Figma", "Storybook"],
    githubUrl: "https://github.com/example/team-workspace-refresh",
    coverImage: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Team Workspace Refresh | Product Design Case Study",
    seoDescription:
      "A work-in-progress workspace redesign exploring clearer project navigation, activity, and task ownership.",
  },
  {
    title: "Legacy CRM Modernization",
    slug: "legacy-crm-modernization",
    shortDescription: "An archived case study on incrementally replacing a tightly coupled CRM interface.",
    description:
      "This archived project documents an incremental modernization of a legacy customer relationship management tool. The work focused on reducing release risk while replacing difficult-to-maintain screens with smaller, tested modules.",
    architecture:
      "The migration introduced a typed API boundary and gradually moved high-change areas into independently testable React modules, leaving stable workflows in place until their replacements were ready.",
    problem:
      "The original interface coupled unrelated workflows and made small changes risky, slowing delivery and increasing regression testing effort.",
    solution:
      "A staged replacement plan established a stable API contract, introduced route-level boundaries, and moved workflows one at a time with regression checks at each step.",
    lessonsLearned:
      "Incremental migration succeeds when the boundary between old and new code is explicit and measurable. Removing a module should be a planned milestone, not an assumption.",
    featured: false,
    status: "ARCHIVED",
    technologies: ["React", "TypeScript", "REST", "Jest", "Webpack"],
    githubUrl: "https://github.com/example/legacy-crm-modernization",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    seoTitle: "Legacy CRM Modernization Case Study",
    seoDescription:
      "An archived case study on reducing risk while replacing a tightly coupled CRM interface incrementally.",
  },
] satisfies Prisma.ProjectCreateInput[];

async function main() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("The portfolio seed is intended for development and testing only.");
  }

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }

  console.info(`Upserted ${projects.length} portfolio projects.`);
}

main()
  .catch((error: unknown) => {
    console.error("Project seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
