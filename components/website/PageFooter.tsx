import { useTranslations } from "next-intl";

export default function PageFooter() {
  const t = useTranslations("Common");

  return (
    <div className="flex justify-center shadow-sm shadow-gray-600">
      <p className="text-sm py-3 text-gray-300">
        &copy; {new Date().getFullYear()} Ömer Uysal. {t("copyright")}.
      </p>
    </div>
  );
}
