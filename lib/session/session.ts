import { getIronSession } from "iron-session";
import { defaultSession, SessionData, sessionOptions } from "./definitions";
import { cookies } from "next/headers";

export async function getSession() {
  const session = await getIronSession<SessionData>(
    await cookies(),
    sessionOptions,
  );

  if (!session.isLoggedIn) {
    session.isLoggedIn = defaultSession.isLoggedIn;
  }

  return session;
}

export async function setSession(user: { id: number; role: string }) {
  const session = await getSession();
  session.userId = String(user.id);
  session.userRole = user.role;
  session.isLoggedIn = true;
  await session.save();
}
