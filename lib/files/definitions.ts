// file-system/image-types.ts  (server-only değil, client'ta da kullanılabilir)
export const imageExtByMime = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
} as const;

export const imageMimeTypes = Object.keys(
  imageExtByMime,
) as (keyof typeof imageExtByMime)[];
