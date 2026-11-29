"use client";

import { useCallback, useEffect, useRef, useState, useTransition, type FormEvent, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Eye, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { archiveProject, createProject, deleteProject, publishProject, updateProject, type ProjectActionResult } from "@/features/projects/actions/project.actions";
import { projectCreateSchema, projectUpdateSchema } from "@/features/projects/schemas/project.schema";
import type { ProjectStatus } from "@/generated/prisma/enums";

type TabId = "general" | "content" | "media" | "seo" | "settings";
type EditorValues = {
  title: string; slug: string; shortDescription: string; description: string; architecture: string;
  problem: string; solution: string; lessonsLearned: string; technologies: string; githubUrl: string;
  liveUrl: string; coverImage: string; gallery: string; seoTitle: string; seoDescription: string;
  ogImage: string; canonicalUrl: string; status: ProjectStatus; featured: boolean;
};
type FieldName = keyof EditorValues;
type PendingAction = "create" | "save" | "publish" | "archive" | "delete" | "autosave";

const tabs: { id: TabId; label: string }[] = [
  { id: "general", label: "General" }, { id: "content", label: "Content" }, { id: "media", label: "Media" }, { id: "seo", label: "SEO" }, { id: "settings", label: "Settings" },
];

const fieldTabs: Partial<Record<FieldName, TabId>> = {
  title: "general", slug: "general", featured: "general", status: "general",
  shortDescription: "content", description: "content", architecture: "content", problem: "content",
  solution: "content", lessonsLearned: "content", technologies: "content", githubUrl: "content", liveUrl: "content",
  coverImage: "media", gallery: "media", seoTitle: "seo", seoDescription: "seo", ogImage: "seo", canonicalUrl: "seo",
};

function toPayload(values: EditorValues) {
  return {
    title: values.title, slug: values.slug, shortDescription: values.shortDescription, description: values.description,
    architecture: values.architecture || null, problem: values.problem || null, solution: values.solution || null,
    lessonsLearned: values.lessonsLearned || null, technologies: values.technologies.split(",").map((item) => item.trim()).filter(Boolean),
    githubUrl: values.githubUrl, liveUrl: values.liveUrl, coverImage: values.coverImage || null,
    featured: values.featured, status: values.status,
    gallery: values.gallery.split("\n").map((item) => item.trim()).filter(Boolean),
    seoTitle: values.seoTitle || null, seoDescription: values.seoDescription || null,
    ogImage: values.ogImage || null, canonicalUrl: values.canonicalUrl,
  };
}

const emptyValues: EditorValues = {
  title: "", slug: "", shortDescription: "", description: "", architecture: "", problem: "", solution: "", lessonsLearned: "",
  technologies: "", githubUrl: "", liveUrl: "", coverImage: "", gallery: "", seoTitle: "", seoDescription: "", ogImage: "", canonicalUrl: "", status: "DRAFT", featured: false,
};

type EditorProject = { id: string; status: ProjectStatus } & Partial<Omit<EditorValues, "technologies" | "gallery" | "status" | "featured">> & { technologies?: string[]; gallery?: string[]; featured?: boolean };

function initialValues(project?: EditorProject): EditorValues {
  if (!project) return emptyValues;
  return { ...emptyValues, ...project, technologies: project.technologies?.join(", ") ?? "", gallery: project.gallery?.join("\n") ?? "", status: project.status, featured: project.featured ?? false };
}

function errorsFromIssues(issues: readonly { path: PropertyKey[]; message: string }[]) {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !errors[field]) errors[field] = issue.message;
  }
  return errors;
}

export function ProjectEditor({ project, created = false }: { project?: EditorProject; created?: boolean }) {
  const isNew = !project;
  const [values, setValues] = useState<EditorValues>(() => initialValues(project));
  const [tab, setTab] = useState<TabId>("general");
  const [notice, setNotice] = useState(isNew ? "Changes are not saved yet." : created ? "Project created. You can continue editing it here." : "All changes saved.");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const baseline = useRef(JSON.stringify(initialValues(project)));
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const showFieldErrors = useCallback((errors: Record<string, string>) => {
    setFieldErrors(errors);
    const firstField = Object.keys(errors)[0] as FieldName | undefined;
    const targetTab = firstField ? fieldTabs[firstField] : undefined;
    if (targetTab) setTab(targetTab);
  }, []);

  const showActionFailure = useCallback((result: Extract<ProjectActionResult, { success: false }>) => {
    setNotice(result.error);
    showFieldErrors(result.fieldErrors ?? {});
  }, [showFieldErrors]);

  const handleUnexpectedFailure = useCallback(() => {
    setNotice("The project could not be saved. Try again.");
    setFieldErrors({});
  }, []);

  useEffect(() => {
    if (isNew || JSON.stringify(values) === baseline.current) return;
    setNotice("Unsaved changes");
    const timeout = window.setTimeout(() => {
      const parsed = projectUpdateSchema.safeParse(toPayload(values));
      if (!parsed.success) {
        setNotice("Complete the highlighted fields to save.");
        showFieldErrors(errorsFromIssues(parsed.error.issues));
        return;
      }
      setPendingAction("autosave");
      startTransition(async () => {
        try {
          const result = await updateProject(project!.id, parsed.data);
          if (result.success) {
            baseline.current = JSON.stringify(values);
            setFieldErrors({});
            setNotice("All changes saved.");
          } else showActionFailure(result);
        } catch {
          handleUnexpectedFailure();
        } finally {
          setPendingAction(null);
        }
      });
    }, 900);
    return () => window.clearTimeout(timeout);
  }, [handleUnexpectedFailure, isNew, project, showActionFailure, showFieldErrors, values]);

  useEffect(() => {
    if (isNew || JSON.stringify(values) === baseline.current) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isNew, values]);

  function set<K extends FieldName>(key: K, value: EditorValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault(); setTab(tabs[next].id); tabRefs.current[next]?.focus();
  }

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = projectCreateSchema.safeParse(toPayload(values));
    if (!parsed.success) {
      setNotice("Please correct the highlighted fields.");
      showFieldErrors(errorsFromIssues(parsed.error.issues));
      return;
    }
    setPendingAction("create");
    startTransition(async () => {
      try {
        const result = await createProject(parsed.data);
        if (result.success) {
          setFieldErrors({});
          if (result.id) router.replace(`/admin/projects/${result.id}?created=1`);
          else setNotice("Project created, but its editor could not be opened.");
        } else showActionFailure(result);
      } catch {
        handleUnexpectedFailure();
      } finally {
        setPendingAction(null);
      }
    });
  }

  function changeStatus(status: "PUBLISHED" | "ARCHIVED") {
    if (!project) { set("status", status); setNotice("Status will be applied when you create this project."); return; }
    setPendingAction(status === "PUBLISHED" ? "publish" : "archive");
    startTransition(async () => {
      try {
        const result = status === "PUBLISHED" ? await publishProject(project.id) : await archiveProject(project.id);
        if (result.success) { set("status", status); setNotice(status === "PUBLISHED" ? "Project published." : "Project archived."); router.refresh(); }
        else showActionFailure(result);
      } catch {
        handleUnexpectedFailure();
      } finally {
        setPendingAction(null);
      }
    });
  }

  function saveNow() {
    if (!project) return;
    const parsed = projectUpdateSchema.safeParse(toPayload(values));
    if (!parsed.success) {
      setNotice("Please correct the highlighted fields.");
      showFieldErrors(errorsFromIssues(parsed.error.issues));
      return;
    }
    setPendingAction("save");
    startTransition(async () => {
      try {
        const result = await updateProject(project.id, parsed.data);
        if (result.success) {
          baseline.current = JSON.stringify(values);
          setFieldErrors({});
          setNotice("All changes saved.");
        } else showActionFailure(result);
      } catch {
        handleUnexpectedFailure();
      } finally {
        setPendingAction(null);
      }
    });
  }

  function confirmDelete() {
    if (!project || !window.confirm(`Permanently delete “${values.title}”? This cannot be undone.`)) return;
    setPendingAction("delete");
    startTransition(async () => {
      try {
        const result = await deleteProject(project.id);
        if (result.success) router.replace("/admin/projects");
        else showActionFailure(result);
      } catch {
        handleUnexpectedFailure();
      } finally {
        setPendingAction(null);
      }
    });
  }

  const inputClass = "mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const areaClass = "mt-1.5 min-h-32 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const errorText = (name: FieldName) => fieldErrors[name] ? <span id={`${name}-error`} role="alert" className="mt-1 block text-xs font-normal text-destructive">{fieldErrors[name]}</span> : null;
  const field = (label: string, name: FieldName, options: { type?: string; hint?: string } = {}) => (
    <label htmlFor={`field-${name}`} className="block text-sm font-medium">{label}
      <input id={`field-${name}`} name={name} className={inputClass} type={options.type ?? "text"} value={values[name] as string} aria-invalid={Boolean(fieldErrors[name])} aria-describedby={fieldErrors[name] ? `${name}-error` : options.hint ? `${name}-hint` : undefined} onChange={(event) => set(name, event.target.value)} />
      {errorText(name)}
      {options.hint ? <span id={`${name}-hint`} className="mt-1 block text-xs font-normal text-muted-foreground">{options.hint}</span> : null}
    </label>
  );
  const textarea = (label: string, name: FieldName, hint?: string) => (
    <label htmlFor={`field-${name}`} className="block text-sm font-medium">{label}<textarea id={`field-${name}`} name={name} className={areaClass} value={values[name] as string} aria-invalid={Boolean(fieldErrors[name])} aria-describedby={fieldErrors[name] ? `${name}-error` : hint ? `${name}-hint` : undefined} onChange={(event) => set(name, event.target.value)} />{errorText(name)}{hint ? <span id={`${name}-hint`} className="mt-1 block text-xs font-normal text-muted-foreground">{hint}</span> : null}</label>
  );
  const pendingLabel = pendingAction === "create" ? "Creating project…" : pendingAction === "publish" ? "Publishing…" : pendingAction === "archive" ? "Archiving…" : pendingAction === "delete" ? "Deleting…" : "Saving changes…";

  return (
    <form onSubmit={handleCreate} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="ghost"><Link href="/admin/projects"><ArrowLeft aria-hidden="true" /> All projects</Link></Button>
        <div className="flex flex-wrap items-center gap-2">
          {project ? <Button asChild variant="outline"><Link href={`/admin/projects/${project.id}/preview`}><Eye aria-hidden="true" /> Preview</Link></Button> : null}
          <Badge variant={values.status === "PUBLISHED" ? "success" : values.status === "ARCHIVED" ? "outline" : "secondary"}>{values.status.toLowerCase()}</Badge>
          {isNew ? <Button type="submit" disabled={pending}><Save aria-hidden="true" /> {pending ? "Creating…" : "Create draft"}</Button> : null}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div role="tablist" aria-label="Project editor sections" className="flex overflow-x-auto border-b border-border px-3">
          {tabs.map((item, index) => <button key={item.id} ref={(node) => { tabRefs.current[index] = node; }} id={`tab-${item.id}`} role="tab" type="button" aria-selected={tab === item.id} aria-controls={`panel-${item.id}`} tabIndex={tab === item.id ? 0 : -1} onClick={() => setTab(item.id)} onKeyDown={(event) => onTabKeyDown(event, index)} className="border-b-2 border-transparent px-4 py-3 text-sm text-muted-foreground hover:text-foreground aria-selected:border-primary aria-selected:font-medium aria-selected:text-foreground">{item.label}</button>)}
        </div>
        <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} tabIndex={0} className="min-h-[26rem] space-y-6 p-5 sm:p-7">
          {tab === "general" ? <>
            <div className="grid gap-5 md:grid-cols-2">{field("Title", "title")}<div>{field("Slug", "slug", { hint: "Lowercase letters, numbers, and hyphens." })}</div></div>
            <label className="flex items-start gap-3 rounded-lg border border-border p-4"><input type="checkbox" name="featured" className="mt-1 size-4 accent-primary" checked={values.featured} aria-invalid={Boolean(fieldErrors.featured)} aria-describedby={fieldErrors.featured ? "featured-error" : undefined} onChange={(event) => set("featured", event.target.checked)} /><span><span className="block text-sm font-medium">Featured project</span><span className="text-xs text-muted-foreground">Show this project prominently in the public portfolio.</span>{errorText("featured")}</span></label>
            <label htmlFor="field-status" className="block max-w-xs text-sm font-medium">Status<select id="field-status" name="status" className={inputClass} value={values.status} aria-invalid={Boolean(fieldErrors.status)} aria-describedby={fieldErrors.status ? "status-error" : undefined} onChange={(event) => set("status", event.target.value as ProjectStatus)}><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option><option value="ARCHIVED">Archived</option></select>{errorText("status")}</label>
          </> : null}
          {tab === "content" ? <>{textarea("Short description", "shortDescription", "Shown in project cards. Up to 280 characters.")}{textarea("Overview", "description")}{textarea("Problem", "problem")}{textarea("Solution", "solution")}{textarea("Architecture", "architecture")}{textarea("Lessons learned", "lessonsLearned")}{field("Technology tags", "technologies", { hint: "Separate technologies with commas." })}{field("GitHub URL", "githubUrl", { type: "url" })}{field("Live demo URL", "liveUrl", { type: "url" })}</> : null}
          {tab === "media" ? <>{field("Cover image URL", "coverImage", { type: "url", hint: "Use a publicly accessible image URL." })}{textarea("Gallery image URLs", "gallery", "Add one public image URL per line. Alt text can be added when media library support is introduced.")}{values.gallery.trim() ? <p className="text-xs text-muted-foreground">{values.gallery.split("\n").filter((line) => line.trim()).length} gallery image URL(s)</p> : null}</> : null}
          {tab === "seo" ? <>{field("SEO title", "seoTitle", { hint: "Leave blank to use the project title." })}{textarea("SEO description", "seoDescription", "Leave blank to use the short description.")}{field("Open Graph image URL", "ogImage", { type: "url" })}{field("Canonical URL", "canonicalUrl", { type: "url", hint: "Leave blank to use the project page URL." })}</> : null}
          {tab === "settings" ? <div className="space-y-6">
            <section className="space-y-3"><h2 className="font-semibold">Publication</h2><p className="text-sm text-muted-foreground">Drafts are private. Published projects appear in the public portfolio. Archived projects are hidden from public listings.</p><div className="flex flex-wrap gap-2"><Button type="button" disabled={pending || values.status === "PUBLISHED"} onClick={() => changeStatus("PUBLISHED")}>{pendingAction === "publish" ? "Publishing…" : "Publish"}</Button><Button type="button" variant="outline" disabled={pending || values.status === "ARCHIVED"} onClick={() => changeStatus("ARCHIVED")}>{pendingAction === "archive" ? "Archiving…" : "Archive"}</Button>{values.status !== "DRAFT" ? <Button type="button" variant="outline" disabled={pending} onClick={() => set("status", "DRAFT")}>Move to draft</Button> : null}</div></section>
            {project ? <section className="space-y-3 border-t border-border pt-5"><h2 className="font-semibold text-destructive">Delete project</h2><p className="text-sm text-muted-foreground">Permanently remove this project and its content. This action cannot be undone.</p><Button type="button" variant="destructive" disabled={pending} onClick={confirmDelete}><Trash2 aria-hidden="true" /> {pendingAction === "delete" ? "Deleting…" : "Delete project"}</Button></section> : null}
          </div> : null}
        </div>
      </div>

      <footer className="sticky bottom-3 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background/95 p-3 shadow-lg backdrop-blur">
        <p role="status" aria-live="polite" className="text-sm text-muted-foreground">{pending ? pendingLabel : notice}</p>
        {project ? <Button type="button" variant="outline" disabled={pending} onClick={saveNow}><Save aria-hidden="true" /> {pendingAction === "save" ? "Saving…" : "Save now"}</Button> : <span className="text-sm text-muted-foreground">Create the draft to enable autosave.</span>}
      </footer>
    </form>
  );
}
