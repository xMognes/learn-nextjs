"use server";

import * as v from "valibot";
import { Resend } from "resend";
import { FormState } from "./types";
import { FormSchema } from "./definitions";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmailAction(
  state: FormState | undefined,
  formData: FormData,
): Promise<FormState | undefined> {
  const validatedForm = v.safeParse(FormSchema, {
    name: formData.get("name"),
    surname: formData.get("surname"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedForm.success) {
    return {
      errors: v.flatten<typeof FormSchema>(validatedForm.issues),
    };
  }

  const { name, surname, email, message } = validatedForm.output;
  const { error: emailError } = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "omeru.tr20@gmail.com",
    subject: "Website Form Submission",
    html: `Name/Surname: ${name} ${surname}<br />Email: ${email}<br />Message: ${message}`,
  });

  if (emailError) {
    throw new Error("Failed to send email");
  }
}
