import "server-only";

import { db } from "@/prisma/db";
import { getBlogBySlug } from "@/lib/queries/blog";
import { withAuthenticate } from "@/lib/dal/auth";
import { generateUniqueSlug } from "@/utils/generate-unique-slug";
import { CreateBlogInput, UpdateBlogInput } from "./types";

const { Blog } = db.orm.public;

const SERVICES = {
  async createBlog(data: CreateBlogInput): Promise<void> {
    const slug = await generateUniqueSlug(data.title, async (slug) => {
      const existing = await getBlogBySlug(slug);
      return existing !== null;
    });

    try {
      await Blog.create({ ...data, slug });
    } catch (error) {
      throw new Error("Blog create failed", { cause: error });
    }
  },
  async updateBlog(id: number, data: UpdateBlogInput): Promise<void> {
    const slug = await generateUniqueSlug(data.title, async (slug) => {
      const existing = await getBlogBySlug(slug, { excludeId: id });
      return existing !== null;
    });

    try {
      await Blog.where({ id }).update({ ...data, slug });
    } catch (error) {
      throw new Error("Blog update failed", { cause: error });
    }
  },
  async deleteBlog(id: number): Promise<void> {
    try {
      await Blog.where({ id }).delete();
    } catch (error) {
      throw new Error("Blog delete failed", { cause: error });
    }
  },
};

export const BlogServices = withAuthenticate(SERVICES);
