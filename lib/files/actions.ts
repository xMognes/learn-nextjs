import "server-only";

import path from "path";
import fs from "fs/promises";
import { imageExtByMime, imageMimeTypes } from "./definitions";

export async function uploadFile(
  file: File,
  targetPath: string,
): Promise<string> {
  if (!(file instanceof File)) {
    throw new Error("No file was selected.");
  }

  if (file.size === 0) {
    throw new Error("The file cannot be empty.");
  }

  const extByMime: Record<string, string> = imageExtByMime;
  const fileExt = extByMime[file.type];

  if (!fileExt) {
    throw new Error("Unsupported file type.");
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadDir = path.join(process.cwd(), targetPath);

  await fs.mkdir(uploadDir, { recursive: true });

  const fileName = crypto.randomUUID() + fileExt;
  const filePath = path.join(uploadDir, fileName);

  await fs.writeFile(filePath, buffer);

  return fileName;
}

export async function deleteFile(filePath: string): Promise<void> {
  if (!filePath.startsWith("public/uploads/")) {
    throw new Error("Invalid file path.");
  }

  const fullPath = path.join(process.cwd(), filePath);

  try {
    await fs.unlink(fullPath);
  } catch (error) {
    throw new Error("Failed to delete file.", { cause: error });
  }
}

export async function uploadImage(
  file: File,
  targetPath: string,
): Promise<string> {
  if (!imageMimeTypes.includes(file.type as keyof typeof imageExtByMime)) {
    throw new Error("Only JPEG and PNG files are allowed.");
  }

  return uploadFile(file, targetPath);
}
