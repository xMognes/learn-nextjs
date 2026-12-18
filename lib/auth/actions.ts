"use server";

import { routes } from "../routes";
import { SignupFormSchema } from "./schema";
import { SignupFormState } from "./types";
import { getSession, setSession } from "../session/session";
import { redirect, unstable_rethrow } from "next/navigation";
import { UserServices } from "@/features/users/services";
import { CreateUserInput } from "@/features/users/types";
import { getUserByEmail } from "../queries/users";
import bcrypt from "bcrypt";
import * as v from "valibot";

export async function signupAction(
  prevState: SignupFormState | undefined,
  formData: FormData,
): Promise<SignupFormState | undefined> {
  const validatedForm = v.safeParse(SignupFormSchema, {
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedForm.success) {
    return {
      errors: v.flatten<typeof SignupFormSchema>(validatedForm.issues),
    };
  }

  const { email, password } = validatedForm.output;
  const hashedPassword = await bcrypt.hash(password, 10);

  const createData: CreateUserInput = {
    email: email,
    password: hashedPassword,
  };

  try {
    await UserServices.createUser(createData);
  } catch (error) {
    unstable_rethrow(error);
    return {
      errors: { message: "An error occurred while creating your account" },
    };
  }

  redirect(routes.login);
}

export async function loginAction(
  prevState: SignupFormState | undefined,
  formData: FormData,
): Promise<SignupFormState | undefined> {
  const validatedForm = v.safeParse(SignupFormSchema, {
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedForm.success) {
    return {
      errors: v.flatten<typeof SignupFormSchema>(validatedForm.issues),
    };
  }

  const { email, password } = validatedForm.output;
  const user = await getUserByEmail(email);

  if (!user) {
    return {
      errors: { message: "Invalid credentials" },
    };
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    return {
      errors: { message: "Invalid credentials" },
    };
  }

  await setSession({ id: user.id, role: user.role });

  redirect(user.role === "ADMIN" ? routes.dashboard.root : routes.profile);
}

export async function logoutAction() {
  const session = await getSession();
  session.destroy();

  redirect(routes.home);
}
