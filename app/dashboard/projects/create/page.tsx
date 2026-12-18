import { routes } from "@/lib/routes";
import { createProjectAction } from "@/features/project/actions";

import Link from "next/link";
import ProjectForm from "../_components/form";

export default function CreateProject() {
  return (
    <>
      <div>
        <h1>Create Project</h1>
        <Link href={routes.dashboard.project.list}>Back to Projects</Link>
      </div>
      <ProjectForm formAction={createProjectAction} />
    </>
  );
}
