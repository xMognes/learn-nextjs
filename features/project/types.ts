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

export type ProjectData = {
  id: number;
  title: string;
  text: string;
  image: string;
};

export type CreateProjectInput = {
  title: string;
  text: string;
  image: string;
};

export type UpdateProjectInput = {
  title: string;
  text: string;
  image?: string;
};
