import { PageType } from "./types";

export const targetDir = (page: PageType) => `/uploads/pages/${page}`;
export const uploadDir = (page: PageType) => `public/uploads/pages/${page}`;
