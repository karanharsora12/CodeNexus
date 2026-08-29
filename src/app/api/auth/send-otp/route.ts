import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users, otps } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { render } from "@react-email/components";
import OtpEmail from "@/components/emails/otp-email";
import { sendMail } from "@/lib/mail";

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
    if (!process.env.SMTP_PASSWORD || !process.env.SMTP_USER) {
      console.log(`[OTP] Generated OTP for ${email}: ${code}`);
      return NextResponse.json({
        success: true,
        message: "OTP logged to console (No SMTP credentials)",
      });
    }

    const emailHtml = await render(
      OtpEmail({ validationCode: code, type }) as React.ReactElement
    );

    const result = await sendMail({
      to: email,
      subject: type === "register" ? "Welcome to CodeNexus!" : "Sign in to CodeNexus",
      html: emailHtml,
    });

    if (!result.success) {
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
