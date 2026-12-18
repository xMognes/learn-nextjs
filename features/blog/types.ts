export type FormState = {
  errors?: {
    message?: string;
    nested?: {
      title?: string[];
      text?: string[];
      image?: string[];
    };
  };
};

export type BlogData = {
  id: number;
  title: string;
  text: string;
  image: string;
};

export type CreateBlogInput = {
  title: string;
  text: string;
  image: string;
};

export type UpdateBlogInput = {
  title: string;
  text: string;
  image?: string;
};
