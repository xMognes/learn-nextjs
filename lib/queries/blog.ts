"use server";

import { pg } from "../db";

const { Blog } = pg;

export const getBlogAll = async () => {
  return Blog.select("id", "title", "text", "image").all();
};

export const getBlogById = async (id: number) => {
  return Blog.select("id", "title", "text", "image").where({ id }).first();
};
