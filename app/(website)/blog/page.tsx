import { Route } from "next";
import { routes } from "@/lib/routes";
import { targetDir } from "@/features/blog/definitions";
import { getBlogAll } from "@/lib/queries/blog";
import { getPageByPage } from "@/lib/queries/page";

import Box from "@/components/layout/Box";
import Link from "next/link";
import Image from "next/image";

export default async function Blog() {
  const blogPosts = await getBlogAll();
  const pageData = await getPageByPage("blog");

  return (
    <div className="content">
      <h1 className="page-title">{pageData?.title}</h1>
      <p className="max-w-lg">{pageData?.text}</p>
      <div className="mt-4">
        {blogPosts.map((post) => (
          <Box key={post.id}>
            <Link href={routes.blog.detail(String(post.id)) as Route}>
              <Image
                src={`${targetDir}/${post.image}`}
                width={200}
                height={200}
                alt={post.title}
              />
              <div>
                <h2 className="text-lg font-semibold mt-2">{post.title}</h2>
                <p className="text-sm">{post.text}</p>
              </div>
            </Link>
          </Box>
        ))}
      </div>
    </div>
  );
}
