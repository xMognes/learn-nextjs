import Link from "next/link";
import Image from "next/image";

import { Route } from "next";
import { routes } from "@/lib/routes";
import { targetDir } from "@/features/blog/definitions";
import { getBlogAll } from "@/lib/queries/blog";
import { deleteBlogAction } from "@/features/blog/actions";

export default async function Blog() {
  const blog = await getBlogAll();

  return (
    <>
      <div className="content flex items-center">
        <h1>Blog</h1>
        <Link href={routes.dashboard.blog.create}>Create Blog</Link>
      </div>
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
          {blog.map((post) => (
            <tr key={post.id}>
              <td>{post.title}</td>
              <td>{post.text}</td>
              <td>
                <Image
                  src={`${targetDir}/${post.image}`}
                  alt={post.title}
                  width={75}
                  height={75}
                  style={{ width: 75, height: 75, objectFit: "cover" }}
                />
              </td>
              <td>
                <Link
                  href={routes.dashboard.blog.update(String(post.id)) as Route}
                >
                  Edit
                </Link>
                <form action={deleteBlogAction.bind(null, post.id)}>
                  <button type="submit">Delete</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
