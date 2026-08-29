import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users, otps } from "@/lib/db/schema";
import { eq, and, gt } from "drizzle-orm";
import { createSession } from "@/lib/auth-utils";

export async function POST(req: Request) {
  try {
    const { email, code } = await req.json();

    if (!email || !code) {
      return NextResponse.json(
        { error: "Email and OTP code are required" },
        { status: 400 },
      );
    }

    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email" },
        { status: 401 },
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
          eq(otps.type, "login"),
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

    // Delete OTP
    await db.delete(otps).where(eq(otps.id, validOtp[0].id));
    await createSession(user.id, user.email, user.name, user.image);

    return NextResponse.json({ success: true, user });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
