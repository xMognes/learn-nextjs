import type { pageTypeValues } from "./schema";

export type FormState = {
  success?: boolean;
  errors?: {
    message?: string;
    nested?: {
      page?: string[];
      title?: string[];
      text?: string[];
      image?: string[];
    };
  };
};

export type PageData = {
  title: string;
  text: string;
  image?: string | null;
};

export type PageType = (typeof pageTypeValues)[number];

export type UpsertContentInput = {
  page: PageType;
  title: string;
  text: string;
  image?: string;
};
