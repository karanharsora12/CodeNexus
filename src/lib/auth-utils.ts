import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secretKey = process.env.AUTH_SECRET || "secret1234567890secret1234567890";
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key);
}

export async function decrypt(input: string): Promise<any> {
  const { payload } = await jwtVerify(input, key, {
    algorithms: ["HS256"],
  });
  return payload;
}

export async function createSession(userId: string, email: string, name: string | null, image: string | null) {
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  const sessionToken = await encrypt({ user: { id: userId, email, name, image }, expires });

  const cookieStore = await cookies();
  cookieStore.set("session", sessionToken, {
    expires,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
}

export async function getSession() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;
  if (!sessionCookie) return null;

  try {
    const parsed = await decrypt(sessionCookie);
    return parsed.user;
  } catch (err) {
    return null;
  }
}

export async function updateSession(updates: { name?: string; image?: string }) {
  const session = await getSession();
  if (!session) return;
  
  await createSession(
    session.id,
    session.email,
    updates.name !== undefined ? updates.name : session.name,
    updates.image !== undefined ? updates.image : session.image
  );
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.set("session", "", {
    expires: new Date(0),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
}
