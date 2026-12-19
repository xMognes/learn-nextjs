import "server-only";

import { db } from "@/prisma/db";
import { getLogger } from "@logtape/logtape";
import { CreateUserInput } from "./types";
import { withAuthenticate } from "@/lib/dal/auth";

const { User } = db.orm.public;
const logger = getLogger("nextapp");

const SERVICES = {
  async createUser(data: CreateUserInput): Promise<void> {
    try {
      await User.create(data);
    } catch (error) {
      logger.error("User create failed", { data });
      throw new Error("User create failed", { cause: error });
    }
  },
};

export const UserServices = withAuthenticate(SERVICES, {
  publicMethods: ["createUser"],
});
