import "server-only";

import * as v from "valibot";
import { db } from "@/src/prisma/db";
import { imageMimeTypes } from "../../file-system/definitions";

const ImageSchema = v.pipe(
  v.unknown(),
  v.transform((file: unknown) =>
    file instanceof File && file.size > 0 ? file : undefined,
  ),
  v.optional(
    v.pipe(
      v.file(),
      v.mimeType(imageMimeTypes, "Please select a JPEG or PNG file."),
      v.maxSize(1024 * 1024, "Please select a file smaller than 1 MB."),
    ),
  ),
);

export const pageTypeValues = db.enums.public.PageType.values;

export type PageType = (typeof pageTypeValues)[number];
export const PageTypeSchema = v.picklist(pageTypeValues);

export const FormSchema = v.object({
  page: PageTypeSchema,
  title: v.pipe(
    v.string("title must be a string."),
    v.trim(),
    v.nonEmpty("Please enter title"),
    v.maxLength(100, "Title must be at most 100 characters long."),
  ),
  text: v.pipe(
    v.string("text must be a string."),
    v.trim(),
    v.nonEmpty("Please enter text"),
    v.maxLength(255, "Text must be at most 255 characters long."),
  ),
  image: ImageSchema,
});
