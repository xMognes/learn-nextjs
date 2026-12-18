import "server-only";

import { db } from "@/prisma/db";

export const pg = db.orm.public;
