"use client";

import Link from "next/link";
import { routes } from "@/lib/routes";
import BlogForm from "../_components/form";
import { createBlogAction } from "@/features/blog/actions";

export default function CreateBlog() {
  return (
    <>
      <div>
        <h1>Create Blog</h1>
        <Link href={routes.dashboard.blog.list}>Back to Blogs</Link>
      </div>
      <BlogForm formAction={createBlogAction} />
    </>
  );
}
