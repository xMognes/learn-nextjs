export type FormState = {
  errors?: {
    nested?: {
      name?: string[];
      surname?: string[];
      email?: string[];
      message?: string[];
    };
  };
};
