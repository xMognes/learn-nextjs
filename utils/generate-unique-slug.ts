import { slugify } from "@/lib/slugify";

type SlugChecker = (slug: string) => Promise<boolean>;

export async function generateUniqueSlug(
  title: string,
  isSlugTaken: SlugChecker,
): Promise<string> {
  const baseSlug = slugify(title);

  let slug = baseSlug;
  let counter = 2;

  while (await isSlugTaken(slug)) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  return slug;
}
