import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users, otps } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { Resend } from "resend";
import OtpEmail from "@/components/emails/otp-email";

const resend = new Resend(process.env.RESEND_API_KEY || "re_dummy_key");

export async function POST(req: Request) {
  try {
    const { email, type } = await req.json();

    if (!email || !type) {
      return NextResponse.json(
        { error: "Email and type are required" },
        { status: 400 },
      );
    }

    if (type !== "login" && type !== "register") {
      return NextResponse.json(
        { error: "Invalid type. Must be 'login' or 'register'" },
        { status: 400 },
      );
    }

    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (type === "register" && existingUser.length > 0) {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 409 },
      );
    }

    if (type === "login" && existingUser.length === 0) {
      return NextResponse.json(
        { error: "Account not found with this email" },
        { status: 404 },
      );
    }

    // Generate 6 digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    // Expire in 10 mins
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    // Save to DB
    await db.insert(otps).values({
      email,
      code,
      type,
      expiresAt,
    });

    // For local testing without an API key, we just log it.
    if (!process.env.RESEND_API_KEY) {
      console.log(`[OTP] Generated OTP for ${email}: ${code}`);
      return NextResponse.json({
        success: true,
        message: "OTP logged to console (No Resend API Key)",
      });
    }

    const { error } = await resend.emails.send({
      from: "CodeNexus <noreply@codenexus.com>",
      to: email,
      subject:
        type === "register" ? "Welcome to CodeNexus!" : "Sign in to CodeNexus",
      react: OtpEmail({ validationCode: code, type }),
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("OTP generation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
