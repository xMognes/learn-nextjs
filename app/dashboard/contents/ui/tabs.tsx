"use client";

import Link from "next/link";
import PageForm from "@/app/dashboard/_ui/forms/page-form";

import type { PageType } from "../../_lib/website/contents/schema";
import type { PageData } from "../../_lib/website/contents/definitions";

const labels: Record<PageType, string> = {
  home: "Home",
  about: "About",
  projects: "Projects",
  blog: "Blog",
  contact: "Contact",
};

const pages = Object.keys(labels) as PageType[];

export default function Tabs({
  content,
  activeTab,
}: {
  content: PageData | null;
  activeTab: PageType;
}) {
  return (
    <div id="tabBar">
      <nav className="tab-nav">
        <ul className="tab-menu">
          {pages.map((page) => (
            <li
              className={`tab-item ${activeTab === page ? "active" : ""}`}
              key={page}
            >
              <Link className="tab-link" href={`?tab=${page}`}>
                {labels[page]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="tab-content">
        <div className="tab-pane" id={activeTab}>
          <h3>{activeTab}</h3>
          <PageForm key={activeTab} page={content} alias={activeTab} />
        </div>
      </div>
    </div>
  );
}
