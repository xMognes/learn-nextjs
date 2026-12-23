import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import { getSession } from "./lib/session/session";
import { routing } from "./i18n/routing";

// next-intl middleware
const handleI18nRouting = createMiddleware(routing);

// Protected and public routes
const protectedRoutes = ["/dashboard", "/profile"];
const publicRoutes = ["/login", "/signup"];

// Get locale and remove locale prefix from pathname
function getLocalizedPathname(pathname: string) {
  const segments = pathname.split("/");
  const possibleLocale = segments[1];

  const locale = routing.locales.includes(
    possibleLocale as (typeof routing.locales)[number],
  )
    ? possibleLocale
    : routing.defaultLocale;

  const pathnameWithoutLocale =
    locale === routing.defaultLocale
      ? pathname
      : pathname.replace(`/${locale}`, "") || "/";

  return {
    locale,
    pathname: pathnameWithoutLocale,
  };
}

// Create locale-aware redirect
function redirectTo(req: NextRequest, pathname: string, locale: string) {
  const url = req.nextUrl.clone();

  const localizedPath =
    locale === routing.defaultLocale ? pathname : `/${locale}${pathname}`;

  url.pathname = localizedPath;

  return NextResponse.redirect(url);
}

export default async function proxy(req: NextRequest) {
  // 1. Handle internationalized routing
  const response = handleI18nRouting(req);

  // 2. Get current locale and normalized pathname
  const { locale, pathname } = getLocalizedPathname(req.nextUrl.pathname);

  // 3. Check route access
  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  const isPublicRoute = publicRoutes.includes(pathname);

  // 4. Skip authentication checks for other routes
  if (!isProtectedRoute && !isPublicRoute) {
    return response;
  }

  // 5. Get session
  const session = await getSession();

  // 6. Redirect unauthenticated users to login
  if (isProtectedRoute && !session?.userId) {
    return redirectTo(req, "/login", locale);
  }

  // 7. Restrict USER role from dashboard
  if (
    isProtectedRoute &&
    session?.userId &&
    session.userRole === "USER" &&
    (pathname === "/dashboard" || pathname.startsWith("/dashboard/"))
  ) {
    return redirectTo(req, "/", locale);
  }

  // 8. Redirect authenticated users from public auth pages
  if (isPublicRoute && session?.userId) {
    return redirectTo(req, "/profile", locale);
  }

  return response;
}

// Routes Proxy should not run on
export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
