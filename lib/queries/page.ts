"use server";

import { pg } from "../db";
import { PageType } from "@/features/pages/types";

const { Page } = pg;

export const getPageByPage = async (page: PageType) => {
  return await Page.select("id", "title", "text", "image")
    .where({ page })
    .first();
};
