"use server";

import * as v from "valibot";
import { SignupFormState, SignupFormSchema } from "./form/definitions";
import { getSession, setSession } from "../../../lib/session/session";
import { db } from "@/src/prisma/db";
import { redirect } from "next/navigation";
import bcrypt from "bcrypt";

export async function signup(
  prevState: SignupFormState | undefined,
  formData: FormData,
): Promise<SignupFormState> {
  const validatedFields = v.safeParse(SignupFormSchema, {
    email: formData.get("email"),
    password: formData.get("password"),
  });

  // Validate form fields
  if (!validatedFields.success) {
    return {
      errors: v.flatten<typeof SignupFormSchema>(validatedFields.issues),
    };
  }

  const { email, password } = validatedFields.output;
  const hashedPassword = await bcrypt.hash(password, 10);

  // Call the provider or db to create a user...
  try {
    await db.orm.public.User.create({
      email: email,
      password: hashedPassword,
    });
  } catch (error) {
    return {
      message: "An error occurred while creating your account.",
    };
  }

  redirect("/login");
}

export async function login(
  prevState: SignupFormState | undefined,
  formData: FormData,
): Promise<SignupFormState> {
  const validatedFields = v.safeParse(SignupFormSchema, {
    email: formData.get("email"),
    password: formData.get("password"),
  });

  // Validate form fields
  if (!validatedFields.success) {
    return {
      errors: v.flatten<typeof SignupFormSchema>(validatedFields.issues),
    };
  }

  const { email, password } = validatedFields.output;
  const user = await db.orm.public.User.select("id", "password", "role")
    .where({ email: email })
    .first();

  if (!user) {
    return {
      message: "Invalid credentials",
    };
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    return {
      message: "Invalid credentials",
    };
  }

  await setSession({ id: user.id, role: user.role });

  redirect(user.role === "ADMIN" ? "/dashboard" : "/profile");
}

export async function logout() {
  const session = await getSession();
  session.destroy();

  redirect("/");
}
