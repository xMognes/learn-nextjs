import "server-only";

import { db } from "@/prisma/db";
import { CreateUserInput } from "./types";
import { withAuthenticate } from "@/lib/dal/auth";

const { User } = db.orm.public;

const SERVICES = {
  async createUser(data: CreateUserInput): Promise<void> {
    try {
      await User.create(data);
    } catch (error) {
      throw new Error("User create failed", { cause: error });
    }
  },
};

export const UserServices = withAuthenticate(SERVICES);
