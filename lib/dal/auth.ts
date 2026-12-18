import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { getSession } from "../session/session";

type Asynchronous<T> = {
  [K in keyof T]: T[K] extends (...args: infer A) => infer R
    ? (...args: A) => Promise<Awaited<R>>
    : T[K];
};

const getCachedSession = cache(getSession);

export async function verifySession() {
  const session = await getCachedSession();
  if (!session.isLoggedIn || !session?.userId) {
    redirect("/login");
  }

  return { isAuth: true };
}

export function withAuthenticate<
  T extends Record<string, (...args: never[]) => unknown>,
>(serviceObj: T, options?: { publicMethods?: (keyof T)[] }): Asynchronous<T> {
  return new Proxy(serviceObj, {
    get(target, prop, receiver) {
      const originalMethod = Reflect.get(target, prop, receiver);

      if (typeof prop !== "string" || typeof originalMethod !== "function") {
        return originalMethod;
      }

      const isPublic = options?.publicMethods?.includes(prop as keyof T);

      return async (...args: never[]) => {
        if (!isPublic) await verifySession();

        return originalMethod.apply(target, args);
      };
    },
  }) as Asynchronous<T>;
}
