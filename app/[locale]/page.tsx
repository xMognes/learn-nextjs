import { routes } from "@/lib/routes";
import { getPageByPage } from "@/lib/queries/page";

import Button from "@/components/form/Button";

export default async function Home() {
  const pageData = await getPageByPage("home");

  return (
    <div className="content">
      <h1 className="page-title">{pageData?.title}</h1>
      <p className="max-w-md">{pageData?.text}</p>
      <div className="flex gap-4 mt-4">
        <Button href={routes.about}>View About</Button>
        <Button href={routes.projects}>View Projects</Button>
      </div>
    </div>
  );
}
