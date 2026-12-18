import "server-only";

import { db } from "@/prisma/db";
import { withAuthenticate } from "@/lib/dal/auth";

import type { PageData, PageType, UpsertContentInput } from "./types";

const { Page } = db.orm.public;

const SERVICES = {
  async getContent(page: PageType): Promise<PageData | null> {
    const data = await Page.select("title", "text", "image")
      .where({ page })
      .first();
    return data;
  },

  async upsertContent(data: UpsertContentInput): Promise<void> {
    try {
      await Page.upsert({
        create: data,
        update: data,
        conflictOn: { page: data.page },
      });
    } catch (error) {
      throw new Error("Page upsert failed", { cause: error });
    }
  },
};

export const ContentServices = withAuthenticate(SERVICES);
