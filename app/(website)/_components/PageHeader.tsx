import Link from "next/link";
import { getSession } from "../../lib/session/session";
import Logo from "../_ui/logo";

export default async function PageHeader() {
  const session = await getSession();

  const routes = [
    { href: "/", label: "Anasayfa" },
    { href: "/about", label: "Hakkımda" },
    { href: "/projects", label: "Projelerim" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "İletişim" },
    {
      href: session.isLoggedIn ? "/logout" : "/login",
      label: session.isLoggedIn ? "Çıkış Yap" : "Giriş Yap",
    },
  ];
  if (!session.isLoggedIn) {
    routes.push({
      href: "/signup",
      label: "Kayıt Ol",
    });
  }
  const menuItems = routes.map(({ href, label }, i) => (
    <li key={i}>
      <Link
        href={href}
        className="text-gray-500 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white align-middle"
      >
        {label}
      </Link>
    </li>
  ));

  return (
    <header className="py-5 shadow-sm shadow-gray-950">
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        <Link
          className="text-gray-500 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
          href="/"
        >
          <Logo />
        </Link>
        <nav>
          <ul className="flex space-x-4">{menuItems}</ul>
        </nav>
      </div>
    </header>
  );
}
