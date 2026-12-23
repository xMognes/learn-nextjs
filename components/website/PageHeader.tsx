import { Route } from "next";
import { routes } from "@/lib/routes";
import { getSession } from "@/lib/session/session";
import { logoutAction } from "@/lib/auth/actions";
import { getTranslations } from "next-intl/server";

import Link from "next/link";
import Logo from "@/components/logo";
import Navbar from "./navbar";

export default async function PageHeader() {
  const session = await getSession();
  const t = await getTranslations("Navigation");

  return (
    <header className="py-5 shadow-sm shadow-gray-950">
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        <Link
          className="text-gray-500 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
          href={routes.home as Route}
        >
          <Logo />
        </Link>
        <nav className="flex">
          <Navbar />
          {session.isLoggedIn && (
            <form action={logoutAction}>
              <button
                className="align-middle ms-4 cursor-pointer"
                type="submit"
              >
                {t("logout")}
              </button>
            </form>
          )}
        </nav>
      </div>
    </header>
  );
}
