import { routes } from "@/lib/routes";
import { updateBlogAction } from "@/features/blog/actions";
import { BlogData } from "@/features/blog/types";
import { getBlogById } from "@/lib/queries/blog";

import Link from "next/link";
import BlogForm from "../../_components/form";

export default async function UpdateBlog({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blogId = Number(id);
  const blogData = await getBlogById(blogId);

  return (
    <>
      <div>
        <h1>Update Blog Post</h1>
        <Link href={routes.dashboard.blog.list}>Back to Blog</Link>
      </div>
      <BlogForm
        formAction={updateBlogAction.bind(null, blogId)}
        blogData={blogData as BlogData}
      />
    </>
  );
}
