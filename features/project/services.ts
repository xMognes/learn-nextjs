import "server-only";

import { db } from "@/prisma/db";
import { withAuthenticate } from "@/lib/dal/auth";
import { CreateProjectInput, UpdateProjectInput } from "./types";

const { Project } = db.orm.public;

const SERVICES = {
  async createProject(data: CreateProjectInput): Promise<void> {
    try {
      await Project.create(data);
    } catch (error) {
      throw new Error("Project create failed", { cause: error });
    }
  },
  async updateProject(id: number, data: UpdateProjectInput): Promise<void> {
    try {
      await Project.where({ id }).update(data);
    } catch (error) {
      throw new Error("Project update failed", { cause: error });
    }
  },
  async deleteProject(id: number): Promise<void> {
    try {
      await Project.where({ id }).delete();
    } catch (error) {
      throw new Error("Project delete failed", { cause: error });
    }
  },
};

export const ProjectServices = withAuthenticate(SERVICES);
