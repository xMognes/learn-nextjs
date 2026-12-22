"use server";

import { pg } from "../db";
import { QueryFilter } from "./types";

const { Blog } = pg;

export const getBlogAll = async () => {
  return Blog.select("id", "title", "slug", "text", "image").all();
};

export const getBlogById = async (id: number) => {
  return Blog.select("id", "title", "text", "image").where({ id }).first();
};

export const getBlogBySlug = async (slug: string, filter?: QueryFilter) => {
  let query = Blog.select("title", "slug", "text", "image").where({ slug });

  const excludeId = filter?.excludeId;

  if (excludeId !== undefined) {
    query = query.where((b) => b.id.neq(excludeId));
  }

  return query.first();
};
