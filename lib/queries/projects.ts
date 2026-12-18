"use server";

import { pg } from "../db";

const { Project } = pg;

export const getProjectAll = async () => {
  return Project.select("id", "title", "text", "image").all();
};

export const getProjectById = async (id: number) => {
  return Project.select("id", "title", "text", "image").where({ id }).first();
};
