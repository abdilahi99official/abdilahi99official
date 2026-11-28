# Component system

This document describes the reusable UI primitives in `src/components`. Components provide consistent semantics, spacing, and visual variants while leaving page content and product identity to their callers.

## Typography

Typography lives in `src/components/shared/typography`.

### Heading

`Heading` renders a semantic `h1` through `h6`; its visual `size` is independent from the heading level. It defaults to an `h2` with the `h2` visual size. Preserve a logical heading outline when choosing `as`.

```tsx
import { Heading } from "@/components/shared/typography/Heading";

<Heading as="h1" size="display">Developer workspace</Heading>
<Heading as="h2" size="h4">Recent projects</Heading>
```

Sizes: `display`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`.

### Text

`Text` is body copy with polymorphic semantic HTML support. It renders a paragraph by default and can use elements such as `span`, `label`, or `div` with their corresponding React props.

```tsx
import { Text } from "@/components/shared/typography/Text";

<Text>Build and ship with confidence.</Text>
<Text as="span" size="sm" tone="muted">Updated just now</Text>
```

Sizes: `xs`, `sm`, `base`, `lg`, `xl`. Tones: `default`, `muted`, `subtle`, `destructive`.

### Code

`Code` styles inline code using the semantic `code` element.

```tsx
import { Code } from "@/components/shared/typography/Code";

<Text>Run <Code>npm run lint</Code> before opening a pull request.</Text>
```

Sizes: `sm`, `md`, `lg`.

## Surfaces

### Card

`Card` is the surface wrapper. Compose its sections to control content and spacing; each section also accepts standard `div` props.

```tsx
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Heading } from "@/components/shared/typography/Heading";

<Card variant="outline">
  <CardHeader><Heading as="h2" size="h4">Project</Heading></CardHeader>
  <CardContent>Project details go here.</CardContent>
  <CardFooter>Updated today</CardFooter>
</Card>
```

Variants: `default`, `outline`, `muted`, `interactive`.

### Badge

`Badge` displays a concise status or category. Supply text that explains the status; color is not the only signal.

```tsx
import { Badge } from "@/components/ui/badge";

<Badge variant="success">Published</Badge>
<Badge variant="warning">Needs review</Badge>
```

Variants: `default`, `secondary`, `outline`, `success`, `warning`, `destructive`.

## Feedback

### LoadingSpinner

`LoadingSpinner` exposes a status to assistive technology. Customize its accessible label for the operation in progress.

```tsx
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

<LoadingSpinner size="sm" label="Loading projects" />
```

Sizes: `sm`, `md`, `lg`.

### EmptyState and ErrorState

Use `EmptyState` when a view has no content yet and optionally provide an icon and action. Use `ErrorState` for a recoverable failure and offer a retry or other recovery action when available. Both accept regular `div` props and caller-provided React content.

```tsx
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";

<EmptyState
  title="No projects yet"
  description="Create a project to get started."
  action={<button type="button">Create project</button>}
/>

<ErrorState
  title="Projects could not be loaded"
  description="Check your connection and try again."
  action={<button type="button">Retry</button>}
/>
```

## Navigation

`Navbar` composes caller supplied brand content, links, and optional actions into a responsive header. `MobileNav` can also be used separately; it uses native `details` disclosure behavior and requires no client-side JavaScript.

```tsx
import { Navbar } from "@/components/navigation/Navbar";

<Navbar
  brand={<a href="/">Workspace</a>}
  items={[
    { label: "Projects", href: "/projects", current: true },
    { label: "Settings", href: "/settings" },
  ]}
  actions={<button type="button">Account</button>}
/>
```

The `current` flag adds `aria-current="page"`. Use descriptive labels, provide a visible focus indicator for custom content, and only set `target` when opening a destination in a new browsing context is intentional.

## Conventions

- Prefer named component exports and the existing `cn` utility for merging caller classes.
- Use CVA for visual variants; keep semantic HTML selection separate from visual size where needed.
- Components accept native element props unless a prop is intentionally reserved for component behavior.
- Keep components server compatible by default. Add a client boundary only when a component needs state, event handlers, effects, or browser APIs.
- Keep heading levels in document order, label navigation landmarks, and give non-text feedback an accessible name.
- Compose primitives instead of coupling them to route-specific content, branding, or data fetching.
