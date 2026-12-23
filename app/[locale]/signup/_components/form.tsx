"use client";

import { useActionState } from "react";
import { signupAction } from "@/lib/auth/actions";

export default function SignupForm() {
  const [state, formAction, isPending] = useActionState(
    signupAction,
    undefined,
  );

  return (
    <form className="flex flex-col gap-2 mt-5" action={formAction}>
      <div>
        <input
          className="form-input"
          id="email"
          name="email"
          placeholder="Email"
        />
        {state?.errors?.nested?.email && <p>{state.errors.nested.email}</p>}
      </div>
      <div>
        <input
          className="form-input"
          id="password"
          name="password"
          type="password"
          placeholder="Password"
        />
        {state?.errors?.nested?.password && (
          <div>
            <p>Password must:</p>
            <ul>
              {state.errors.nested.password.map((error, i) => (
                <li key={i}>- {error}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <button
        className="form-button ml-auto mt-2"
        disabled={isPending}
        type="submit"
      >
        Kayıt Ol
      </button>
      {state?.errors?.message && <p>{state.errors.message}</p>}
    </form>
  );
}
