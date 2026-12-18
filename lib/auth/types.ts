export type SignupFormState = {
  errors?: {
    message?: string;
    nested?: {
      email?: string[];
      password?: string[];
    };
  };
};
