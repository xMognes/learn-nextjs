"use server";

import ContentTabs from "./ui/tabs";
import { ContentServices } from "../_lib/website/contents/services";

import { PageType, pageTypeValues } from "../_lib/website/contents/schema";

export default async function ContentManagement({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const activeTab: PageType = pageTypeValues.includes(tab as PageType)
    ? (tab as PageType)
    : "home";
  const content = await ContentServices.getContent(activeTab);

  return (
    <>
      <h1>İçerikler</h1>
      <ContentTabs content={content} activeTab={activeTab} />
    </>
  );
}
