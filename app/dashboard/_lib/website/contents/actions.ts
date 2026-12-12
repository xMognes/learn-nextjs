"use server";

import * as v from "valibot";
import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { FormSchema } from "./schema";
import { FormState } from "./definitions";
import { ContentServices } from "./services";
import { verifySession } from "@/app/lib/dal/auth";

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

  try {
    await ContentServices.upsertContent(validatedForm.output);
  } catch (error) {
    unstable_rethrow(error);

    return {
      errors: {
        message:
          error instanceof Error ? error.message : "An unknown error occurred.",
      },
    };
  }

  revalidatePath("/dashboard/contents");
  return { success: true };
}
