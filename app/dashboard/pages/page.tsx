import { pageTypeValues } from "@/features/pages/schema";
import { ContentServices } from "@/features/pages/services";
import type { PageType } from "@/features/pages/types";

import ContentTabs from "./_components/tabs";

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
