export function slugify(text: string): string {
  const turkishChars: Record<string, string> = {
    ç: "c",
    ğ: "g",
    ı: "i",
    ö: "o",
    ş: "s",
    ü: "u",
  };

  const slug = text
    .toLowerCase()
    .replace(/[çğıöşü]/g, (char) => turkishChars[char])
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!slug) {
    throw new Error("Başlıktan geçerli bir slug oluşturulamadı.");
  }

  return slug;
}
