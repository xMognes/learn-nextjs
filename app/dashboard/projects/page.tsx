import { Route } from "next";
import { routes } from "@/lib/routes";
import { targetDir } from "@/features/project/definitions";
import { deleteProjectAction } from "@/features/project/actions";
import { getProjectAll } from "@/lib/queries/projects";

import Link from "next/link";
import Image from "next/image";
import Form from "next/form";

export default async function Projects() {
  const projects = await getProjectAll();

  return (
    <div>
      <div className="content flex items-center">
        <h1>Projects</h1>
        <Link href={routes.dashboard.project.create}>Create Project</Link>
      </div>
      <div>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Text</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td>{project.title}</td>
                <td>{project.text}</td>
                <td>
                  <Image
                    src={`${targetDir}/${project.image}`}
                    alt={project.title}
                    width={75}
                    height={75}
                    style={{ width: 75, height: 75, objectFit: "cover" }}
                  />
                </td>
                <td>
                  <Link
                    href={
                      routes.dashboard.project.update(
                        String(project.id),
                      ) as Route
                    }
                  >
                    Edit
                  </Link>
                  <Form action={deleteProjectAction.bind(null, project.id)}>
                    <button type="submit">Delete</button>
                  </Form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
