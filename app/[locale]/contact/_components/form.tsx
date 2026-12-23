"use client";

import { useActionState } from "react";
import { sendEmailAction } from "@/lib/email/actions";

export default function ContactForm() {
  const [state, action, isPending] = useActionState(sendEmailAction, undefined);

  return (
    <form className="flex flex-col gap-2 mt-5" action={action}>
      <div className="flex gap-3">
        <input className="form-input" name="name" placeholder="Name" required />
        <input
          className="form-input"
          name="surname"
          placeholder="Surname"
          required
        />
        {state?.errors?.nested?.name && <p>{state.errors.nested.name}</p>}
        {state?.errors?.nested?.surname && <p>{state.errors.nested.surname}</p>}
      </div>
      <input
        className="form-input"
        name="email"
        placeholder="E-mail"
        required
      />
      {state?.errors?.nested?.email && <p>{state.errors.nested.email}</p>}
      <textarea
        className="form-input"
        name="message"
        placeholder="Message"
        required
      />
      {state?.errors?.nested?.message && <p>{state.errors.nested.message}</p>}
      <button
        className="form-button mt-2 ml-auto"
        type="submit"
        disabled={isPending}
      >
        Submit
      </button>
    </form>
  );
}
