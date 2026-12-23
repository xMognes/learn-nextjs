import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "tr"],
  defaultLocale: "en",

  // Varsayılan dilin URL'de görünmesini engeller.
  localePrefix: "as-needed",

  // Tarayıcı diline göre otomatik yönlendirmeyi kapatır.
  localeDetection: false,
});
