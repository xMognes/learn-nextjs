const dashboard = "/dashboard";

export const routes = {
  home: "/",
  blog: {
    list: "/blog",
    detail: (slug: string) => `/blog/${slug}`,
  },
  about: "/about",
  contact: "/contact",
  projects: "/projects",
  login: "/login",
  signup: "/signup",
  profile: "/profile",
  dashboard: {
    root: dashboard,
    pages: `${dashboard}/pages`,
    blog: {
      list: `${dashboard}/blog`,
      create: `${dashboard}/blog/create`,
      update: (id: string) => `${dashboard}/blog/${id}/update`,
    },
    project: {
      list: `${dashboard}/projects`,
      create: `${dashboard}/projects/create`,
      update: (id: string) => `${dashboard}/projects/${id}/update`,
    },
  },
} as const;

export const publicNavigation = [
  { href: routes.home, translationKey: "home" },
  { href: routes.about, translationKey: "about" },
  { href: routes.projects, translationKey: "projects" },
  { href: routes.blog.list, translationKey: "blog" },
  { href: routes.contact, translationKey: "contact" },
] as const;

export const authNavigation = [
  { href: routes.login, translationKey: "login" },
  { href: routes.signup, translationKey: "signup" },
] as const;
