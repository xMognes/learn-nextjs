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
};
