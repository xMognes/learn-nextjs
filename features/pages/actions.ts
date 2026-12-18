"use server";

import path from "path";
import * as v from "valibot";
import { routes } from "@/lib/routes";
import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { FormSchema } from "./schema";
import { FormState, UpsertContentInput } from "./types";
import { ContentServices } from "./services";
import { verifySession } from "@/lib/dal/auth";
import { deleteFile, uploadImage } from "@/lib/files/actions";
import { uploadDir } from "./definitions";

export async function upsertContentAction(
  prevState: FormState | undefined,
  formData: FormData,
): Promise<FormState | undefined> {
  await verifySession(); // Kullanıcı yetkisi doğrula

  const validatedForm = v.safeParse(FormSchema, {
    page: formData.get("page"),
    title: formData.get("title"),
    text: formData.get("text"),
    image: formData.get("image"),
  });

  if (!validatedForm.success) {
    return {
      errors: v.flatten<typeof FormSchema>(validatedForm.issues),
    };
  }

  const { page, title, text, image } = validatedForm.output;

  const oldImageName = image
    ? (await ContentServices.getContent(page))?.image
    : null;
  const newImageName = image ? await uploadImage(image, uploadDir(page)) : null;

  const upsertData: UpsertContentInput = {
    page: page,
    title: title,
    text: text,
  };

  if (newImageName) {
    upsertData.image = newImageName;
  }

  try {
    await ContentServices.upsertContent(upsertData);
  } catch (error) {
    if (newImageName) {
      try {
        await deleteFile(path.join(uploadDir(page), newImageName));
      } catch (error) {
        throw new Error("New image cleanup file failed", { cause: error });
      }
    }

    unstable_rethrow(error);

    return {
      errors: {
        message: "Page update failed",
      },
    };
  }

  if (newImageName && oldImageName && newImageName !== oldImageName) {
    try {
      await deleteFile(path.join(uploadDir(page), path.basename(oldImageName)));
    } catch (error) {
      throw new Error("Old image cleanup file failed", { cause: error });
    }
  }

  revalidatePath(routes.dashboard.pages);
  return { success: true };
}
