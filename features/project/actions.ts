"use server";

import * as v from "valibot";
import path from "path";
import { routes } from "@/lib/routes";
import { uploadDir } from "./definitions";
import { verifySession } from "@/lib/dal/auth";
import { ProjectServices } from "./services";
import { deleteFile, uploadFile } from "@/lib/files/actions";
import { redirect, unstable_rethrow } from "next/navigation";
import { CreateFormSchema, UpdateFormSchema } from "./schema";
import { FormState, CreateProjectInput, UpdateProjectInput } from "./types";
import { getProjectById } from "@/lib/queries/projects";

export async function createProjectAction(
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

  const imageName = await uploadFile(image, uploadDir);
  const createData: CreateProjectInput = {
    title: title,
    text: text,
    image: imageName,
  };

  try {
    await ProjectServices.createProject(createData);
  } catch (error) {
    await deleteFile(path.join(uploadDir, imageName)).catch(
      (e) => new Error("New image cleanup faile failed", { cause: e }),
    );

    unstable_rethrow(error);
    return { errors: { message: "Project create failed" } };
  }

  redirect(routes.dashboard.project.list);
}

export async function updateProjectAction(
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

  const oldImageName = image ? (await getProjectById(id))?.image : null;
  const newImageName = image ? await uploadFile(image, uploadDir) : null;

  const updateData: UpdateProjectInput = {
    title: title,
    text: text,
  };

  if (newImageName) {
    updateData.image = newImageName;
  }

  try {
    await ProjectServices.updateProject(id, updateData);
  } catch (error) {
    if (newImageName) {
      await deleteFile(path.join(uploadDir, newImageName)).catch(
        (e) => new Error("New image cleanup file failed", { cause: e }),
      );
    }

    unstable_rethrow(error);
    return { errors: { message: "Project update failed" } };
  }

  if (newImageName && oldImageName && newImageName !== oldImageName) {
    await deleteFile(path.join(uploadDir, path.basename(oldImageName))).catch(
      (e) => new Error("Old image cleanup file failed", { cause: e }),
    );
  }

  redirect(routes.dashboard.project.list);
}

export async function deleteProjectAction(id: number): Promise<void> {
  await verifySession();

  const imageName = (await getProjectById(id))?.image;

  try {
    await ProjectServices.deleteProject(id);
  } catch (error) {
    unstable_rethrow(error);
    throw new Error("Project delete failed", { cause: error });
  }

  if (imageName) {
    await deleteFile(path.join(uploadDir, path.basename(imageName))).catch(
      (e) => new Error("Image cleanup faile failed", { cause: e }),
    );
  }

  redirect(routes.dashboard.project.list);
}
