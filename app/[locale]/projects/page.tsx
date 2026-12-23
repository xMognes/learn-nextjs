import { targetDir } from "@/features/project/definitions";
import { getPageByPage } from "@/lib/queries/page";
import { getProjectAll } from "@/lib/queries/projects";

import Box from "@/components/layout/Box";
import Image from "next/image";

export default async function Projects() {
  const projects = await getProjectAll();
  const pageData = await getPageByPage("projects");

  return (
    <div className="content">
      <h1 className="page-title">{pageData?.title}</h1>
      <p className="max-w-lg">{pageData?.text}</p>
      <div className="mt-4">
        {projects.map((project) => (
          <Box key={project.id}>
            <Image
              src={`${targetDir}/${project.image}`}
              width={200}
              height={200}
              alt={project.title}
            />
            <div>
              <h2 className="text-lg font-semibold mt-2">{project.title}</h2>
              <p className="text-sm">{project.text}</p>
            </div>
          </Box>
        ))}
      </div>
    </div>
  );
}
