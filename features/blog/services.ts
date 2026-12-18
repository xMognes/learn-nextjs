import "server-only";

import { db } from "@/prisma/db";
import { withAuthenticate } from "@/lib/dal/auth";
import { CreateBlogInput, UpdateBlogInput } from "./types";

const { Blog } = db.orm.public;

const SERVICES = {
  async createBlog(data: CreateBlogInput): Promise<void> {
    try {
      await Blog.create(data);
    } catch (error) {
      throw new Error("Blog create failed", { cause: error });
    }
  },
  async updateBlog(id: number, data: UpdateBlogInput): Promise<void> {
    try {
      await Blog.where({ id }).update(data);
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
