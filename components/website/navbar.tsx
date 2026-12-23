import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { authNavigation, publicNavigation } from "@/lib/routes";

export default async function Navbar() {
  const t = await getTranslations("Navigation");

  return (
    <nav>
      <ul className="flex space-x-4">
        {[...publicNavigation, ...authNavigation].map(
          ({ href, translationKey }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-gray-500 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
              >
                {t(translationKey)}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
