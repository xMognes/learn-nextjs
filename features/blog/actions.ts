"use server";

import path from "path";
import * as v from "valibot";
import { routes } from "@/lib/routes";
import { getBlogById } from "@/lib/queries/blog";
import { uploadDir } from "./definitions";
import { BlogServices } from "./services";
import { verifySession } from "@/lib/dal/auth";
import { deleteFile, uploadImage } from "@/lib/files/actions";
import { redirect, unstable_rethrow } from "next/navigation";
import { CreateFormSchema, UpdateFormSchema } from "./schema";
import { FormState, CreateBlogInput, UpdateBlogInput } from "./types";

export async function createBlogAction(
  state: FormState | undefined,
  formData: FormData,
): Promise<FormState | undefined> {
  await verifySession();

  const validatedForm = v.safeParse(CreateFormSchema, {
    title: formData.get("title"),
    text: formData.get("text"),
    image: formData.get("image"),
  });

  if (!validatedForm.success) {
    return {
      errors: v.flatten<typeof CreateFormSchema>(validatedForm.issues),
    };
  }

  const { title, text, image } = validatedForm.output;

  const imageName = await uploadImage(image, uploadDir);
  const createData: CreateBlogInput = {
    title: title,
    text: text,
    image: imageName,
  };

  try {
    await BlogServices.createBlog(createData);
  } catch (error) {
    await deleteFile(path.join(uploadDir, imageName)).catch(
      (e) => new Error("New image cleanup file failed", { cause: e }),
    );

    unstable_rethrow(error);
    return { errors: { message: "Blog create failed" } };
  }

  redirect(routes.dashboard.blog.list);
}

export async function updateBlogAction(
  id: number,
  state: FormState | undefined,
  formData: FormData,
): Promise<FormState | undefined> {
  await verifySession();

  const formImage = formData.get("image");
  const validatedForm = v.safeParse(UpdateFormSchema, {
    title: formData.get("title"),
    text: formData.get("text"),
    image:
      formImage instanceof File && formImage.size > 0 ? formImage : undefined,
  });

  if (!validatedForm.success) {
    return {
      errors: v.flatten<typeof UpdateFormSchema>(validatedForm.issues),
    };
  }

  const { title, text, image } = validatedForm.output;

  const oldImageName = image ? (await getBlogById(id))?.image : null;
  const newImageName = image ? await uploadImage(image, uploadDir) : null;

  const updateData: UpdateBlogInput = {
    title: title,
    text: text,
  };

  if (newImageName) {
    updateData.image = newImageName;
  }

  try {
    await BlogServices.updateBlog(id, updateData);
  } catch (error) {
    if (newImageName) {
      await deleteFile(path.join(uploadDir, newImageName)).catch(
        (e) => new Error("New image cleanup file failed", { cause: e }),
      );
    }

    unstable_rethrow(error);
    return { errors: { message: "Blog update failed" } };
  }

  if (newImageName && oldImageName && newImageName !== oldImageName) {
    await deleteFile(path.join(uploadDir, path.basename(oldImageName))).catch(
      (e) => new Error("Old image cleanup file failed", { cause: e }),
    );
  }

  redirect(routes.dashboard.blog.list);
}

export async function deleteBlogAction(id: number): Promise<void> {
  await verifySession();

  const imageName = (await getBlogById(id))?.image;

  try {
    await BlogServices.deleteBlog(id);
  } catch (error) {
    unstable_rethrow(error);
    throw new Error("Blog delete failed", { cause: error });
  }

  if (imageName) {
    await deleteFile(path.join(uploadDir, path.basename(imageName))).catch(
      (e) => new Error("Image cleanup file failed", { cause: e }),
    );
  }

  redirect(routes.dashboard.blog.list);
}
