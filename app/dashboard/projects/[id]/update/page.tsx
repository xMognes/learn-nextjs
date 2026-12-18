import Link from "next/link";
import { routes } from "@/lib/routes";
import ProjectForm from "@/app/dashboard/projects/_components/form";
import { ProjectData } from "@/features/project/types";
import { updateProjectAction } from "@/features/project/actions";
import { getProjectById } from "@/lib/queries/projects";

export default async function UpdateProject({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const projectId = Number(id);
  const projectData = await getProjectById(projectId);

  return (
    <div>
      <div>
        <h1>Update Project</h1>
        <Link href={routes.dashboard.project.list}>Back to Projects</Link>
      </div>
      <ProjectForm
        formAction={updateProjectAction.bind(null, projectId)}
        projectData={projectData as ProjectData}
      />
    </div>
  );
}
