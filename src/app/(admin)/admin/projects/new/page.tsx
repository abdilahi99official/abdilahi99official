import { PageHeading } from "@/components/admin/PageHeading";
import { ProjectEditor } from "@/features/projects/components/admin/ProjectEditor";

export default function NewProjectPage() {
  return <><PageHeading title="Create project" description="Start a draft and add the details for your portfolio case study." /><ProjectEditor /></>;
}
