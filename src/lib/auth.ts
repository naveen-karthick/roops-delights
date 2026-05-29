import { cookies } from "next/headers";
import type { AdminSession, UserSession } from "@/types";

const ADMIN_COOKIE = "roops_admin_session";
const USER_COOKIE = "roops_user_session";

// Demo credentials — replace with env vars / Postgres later
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@roopsdelights.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

const DEMO_USERS = [
  {
    id: "user-1",
    email: "demo@example.com",
    name: "Demo User",
    phone: "+447700900001",
    password: "demo123",
  },
];

export async function verifyAdmin(email: string, password: string): Promise<boolean> {
  return email === ADMIN_EMAIL && password === ADMIN_PASSWORD;
}

export async function verifyUser(
  email: string,
  password: string
): Promise<(typeof DEMO_USERS)[0] | null> {
  const user = DEMO_USERS.find((u) => u.email === email && u.password === password);
  return user ?? null;
}

export async function registerUser(data: {
  email: string;
  name: string;
  phone: string;
  password: string;
}): Promise<(typeof DEMO_USERS)[0]> {
  const existing = DEMO_USERS.find((u) => u.email === data.email);
  if (existing) throw new Error("Email already registered");

  const user = {
    id: `user-${Date.now()}`,
    ...data,
  };
  DEMO_USERS.push(user);
  return user;
}

export async function setAdminSession(email: string): Promise<void> {
  const session: AdminSession = { role: "admin", email };
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });
}

export async function setUserSession(user: {
  id: string;
  email: string;
  name: string;
}): Promise<void> {
  const session: UserSession = {
    role: "user",
    userId: user.id,
    email: user.email,
    name: user.name,
  };
  const cookieStore = await cookies();
  cookieStore.set(USER_COOKIE, JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
}

export async function clearUserSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(USER_COOKIE);
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(ADMIN_COOKIE)?.value;
  if (!raw) return null;
  try {
    const session = JSON.parse(raw) as AdminSession;
    return session.role === "admin" ? session : null;
  } catch {
    return null;
  }
}

export async function getUserSession(): Promise<UserSession | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(USER_COOKIE)?.value;
  if (!raw) return null;
  try {
    const session = JSON.parse(raw) as UserSession;
    return session.role === "user" ? session : null;
  } catch {
    return null;
  }
}

export { ADMIN_COOKIE, USER_COOKIE };
