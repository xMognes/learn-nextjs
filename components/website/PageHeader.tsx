import { Route } from "next";
import { routes } from "@/lib/routes";
import { logoutAction } from "../../lib/auth/actions";
import { getSession } from "@/lib/session/session";

import Link from "next/link";
import Logo from "@/components/logo";

type NavLink = { href: string; label: string };

const publicLinks: NavLink[] = [
  { href: routes.home, label: "Anasayfa" },
  { href: routes.about, label: "Hakkımda" },
  { href: routes.projects, label: "Projelerim" },
  { href: routes.blog.list, label: "Blog" },
  { href: routes.contact, label: "İletişim" },
];

export default async function PageHeader() {
  const session = await getSession();

  const authLinks: NavLink[] = !session.isLoggedIn
    ? [
        { href: routes.login, label: "Giriş Yap" },
        { href: routes.signup, label: "Kayıt Ol" },
      ]
    : [];

  const menuLinks = [...publicLinks, ...authLinks];

  return (
    <header className="py-5 shadow-sm shadow-gray-950">
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        <Link
          className="text-gray-500 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
          href={routes.home}
        >
          <Logo />
        </Link>
        <nav className="flex">
          <ul className="flex space-x-4">
            {menuLinks.map(({ href, label }, i) => (
              <li key={i}>
                <Link
                  href={href as Route}
                  className="text-gray-500 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white align-middle"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          {session.isLoggedIn && (
            <form action={logoutAction}>
              <button
                className="align-middle ms-4 cursor-pointer"
                type="submit"
              >
                Çıkış Yap
              </button>
            </form>
          )}
        </nav>
      </div>
    </header>
  );
}
