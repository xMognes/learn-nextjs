import { targetDir } from "@/features/blog/definitions";
import { getBlogBySlug } from "@/lib/queries/blog";

import Image from "next/image";

export default async function BlogDetail({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const postData = await getBlogBySlug(slug);

  return (
    <div className="content">
      <Image
        src={`${targetDir}/${postData?.image}`}
        width={200}
        height={200}
        alt={postData!.title}
      />
      <h1 className="page-title">{postData?.title}</h1>
      <p className="max-w-lg">{postData?.text}</p>
    </div>
  );
}
