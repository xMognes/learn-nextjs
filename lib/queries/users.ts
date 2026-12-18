"use server";

import { pg } from "../db";

const { User } = pg;

export const getUserByEmail = async (email: string) => {
  return User.select("id", "email", "password", "role")
    .where({ email })
    .first();
};
