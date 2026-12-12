import "server-only";

import path from "path";
import { db } from "@/src/prisma/db";
import { PageData } from "./definitions";
import { deleteFile, uploadImage } from "../../file-system/actions";
import { withAuthenticate } from "@/app/lib/dal/auth";

import type { PageType } from "./schema";

const SERVICES = {
  async getContent(page: PageType): Promise<PageData | null> {
    const data = await db.orm.public.Page.select("title", "text")
      .where({
        page: page,
      })
      .first();
    return data;
  },
  async upsertContent(data: {
    page: PageType;
    title: string;
    text: string;
    image?: File;
  }): Promise<void> {
    const uploadDir = "public/uploads/contents/" + data.page;
    const oldImageName = data.image
      ? (
          await db.orm.public.Page.select("image")
            .where({
              page: data.page,
            })
            .first()
        )?.image
      : null;
    const newImageName = data.image
      ? await uploadImage(data.image, uploadDir)
      : null;

    const writeData = {
      page: data.page,
      title: data.title,
      text: data.text,
    };

    try {
      await db.orm.public.Page.upsert({
        create: { ...writeData, image: newImageName },
        update: {
          ...writeData,
          ...(newImageName ? { image: newImageName } : {}),
        },
        conflictOn: { page: data.page },
      });
    } catch (error) {
      if (newImageName) {
        const newFilePath = path.join(uploadDir, newImageName);
        await deleteFile(newFilePath);
      }
      throw error;
    }

    if (newImageName && oldImageName) {
      const oldFilePath = path.join(uploadDir, path.basename(oldImageName));
      await deleteFile(oldFilePath);
    }
  },
};

export const ContentServices = withAuthenticate(SERVICES);
