import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users, otps } from "@/lib/db/schema";
import { eq, and, gt } from "drizzle-orm";
import { createSession } from "@/lib/auth-utils";

export async function POST(req: Request) {
  try {
    const { email, name, code } = await req.json();

    if (!email || !name || !code) {
      return NextResponse.json(
        { error: "Email, name, and OTP code are required" },
        { status: 400 },
      );
    }

    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser.length > 0) {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 409 },
      );
    }

    // Verify OTP
    const validOtp = await db
      .select()
      .from(otps)
      .where(
        and(
          eq(otps.email, email),
          eq(otps.code, code),
          eq(otps.type, "register"),
          gt(otps.expiresAt, new Date())
        )
      )
      .limit(1);

    if (validOtp.length === 0) {
      return NextResponse.json(
        { error: "Invalid or expired OTP" },
        { status: 400 },
      );
    }

    // Optionally delete the OTP so it can't be reused
    await db.delete(otps).where(eq(otps.id, validOtp[0].id));

    const [newUser] = await db
      .insert(users)
      .values({
        email,
        name: name?.trim() || null,
      })
      .returning();

    await createSession(newUser.id, newUser.email, newUser.name, newUser.image);

    return NextResponse.json({ success: true, user: newUser });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
