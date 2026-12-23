import Image from "next/image";
import { targetDir } from "@/features/pages/definitions";
import { getPageByPage } from "@/lib/queries/page";

export default async function About() {
  const pageData = await getPageByPage("about");

  return (
    <div className="content flex items-center">
      <div>
        <h1 className="page-title">{pageData?.title}</h1>
        <p className="max-w-md">{pageData?.text}</p>
      </div>
      {pageData?.image && (
        <Image
          src={`${targetDir("about")}/${pageData.image}`}
          width={256}
          height={340}
          alt="About"
          className="ml-10"
        />
      )}
    </div>
  );
}
