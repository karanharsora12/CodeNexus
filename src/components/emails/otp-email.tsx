import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
  Section,
  Row,
  Column,
  Hr,
  Link,
} from "@react-email/components";
import * as React from "react";

interface OtpEmailProps {
  validationCode: string;
  type: "login" | "register";
  name?: string;
}

export const OtpEmail = ({ validationCode, type, name }: OtpEmailProps) => {
  const isRegister = type === "register";
  const displayName = name || "there";

  return (
    <Html>
      <Head />
      <Preview>
        {isRegister
          ? "Welcome to DevNexus - Verify your email"
          : "Your DevNexus sign-in code"}
      </Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Logo */}
          <Section style={logoSection}>
            <div style={logoBox}>
              <span style={logoText}>DevNexus</span>
            </div>
          </Section>

          {/* Main Card */}
          <Section style={card}>
            {/* Heading */}
            <Heading style={heading}>
              {isRegister ? "Welcome to DevNexus!" : "Sign in to DevNexus"}
            </Heading>

            <Text style={greeting}>Hi {displayName},</Text>

            <Text style={text}>
              {isRegister
                ? "Thanks for joining the developer community! Use the code below to verify your email and complete your registration."
                : "We received a sign-in request. Use the code below to access your account."}
            </Text>

            {/* OTP Code Box */}
            <Section style={codeSection}>
              <div style={codeBox}>
                <Text style={codeLabel}>Your verification code</Text>
                <Text style={code}>{validationCode}</Text>
              </div>
            </Section>

            {/* Expiry Warning */}
            <Section style={warningSection}>
              <div style={warningBox}>
                <Text style={warningText}>
                  This code expires in <strong>10 minutes</strong>. If you
                  didn&apos;t request this, you can safely ignore this email.
                </Text>
              </div>
            </Section>

            <Text style={securityText}>
              Never share this code with anyone. DevNexus will never ask for
              your code via phone or email.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default OtpEmail;

// ---------- Styles ----------

const body: React.CSSProperties = {
  backgroundColor: "#f1f5f9",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  margin: 0,
  padding: "40px 16px",
};

const container: React.CSSProperties = {
  maxWidth: "480px",
  margin: "0 auto",
};

const logoSection: React.CSSProperties = {
  textAlign: "center",
  padding: "0 0 28px",
};

const logoBox: React.CSSProperties = {
  display: "inline-block",
  backgroundColor: "#7c3aed",
  borderRadius: "10px",
  padding: "8px 16px",
};

const logoText: React.CSSProperties = {
  color: "#ffffff",
  fontSize: "18px",
  fontWeight: "700",
  letterSpacing: "-0.3px",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
};

const card: React.CSSProperties = {
  backgroundColor: "#ffffff",
  borderRadius: "16px",
  padding: "40px 32px",
  boxShadow:
    "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)",
};

const iconSection: React.CSSProperties = {
  textAlign: "center",
  padding: "0 0 24px",
};

const iconCircle: React.CSSProperties = {
  display: "inline-block",
  width: "64px",
  height: "64px",
  lineHeight: "64px",
  backgroundColor: "#f3f4f6",
  borderRadius: "50%",
  textAlign: "center",
};

const iconEmoji: React.CSSProperties = {
  fontSize: "28px",
  lineHeight: "64px",
};

const heading: React.CSSProperties = {
  color: "#111827",
  fontSize: "22px",
  fontWeight: "700",
  lineHeight: "28px",
  margin: "0 0 8px",
  textAlign: "center",
};

const greeting: React.CSSProperties = {
  color: "#374151",
  fontSize: "15px",
  lineHeight: "24px",
  margin: "0 0 16px",
  textAlign: "center",
};

const text: React.CSSProperties = {
  color: "#6b7280",
  fontSize: "15px",
  lineHeight: "24px",
  margin: "0 0 28px",
  textAlign: "center",
};

const codeSection: React.CSSProperties = {
  padding: "0 0 24px",
};

const codeBox: React.CSSProperties = {
  backgroundColor: "#f9fafb",
  border: "2px dashed #e5e7eb",
  borderRadius: "12px",
  padding: "24px 16px",
  textAlign: "center",
};

const codeLabel: React.CSSProperties = {
  color: "#9ca3af",
  fontSize: "11px",
  fontWeight: "600",
  letterSpacing: "1.2px",
  textTransform: "uppercase" as const,
  margin: "0 0 12px",
};

const code: React.CSSProperties = {
  color: "#7c3aed",
  fontSize: "40px",
  fontWeight: "800",
  letterSpacing: "10px",
  lineHeight: "1",
  margin: 0,
  fontFamily:
    '"SF Mono", "Fira Code", "Fira Mono", "Roboto Mono", "Courier New", monospace',
};

const warningSection: React.CSSProperties = {
  padding: "0 0 20px",
};

const warningBox: React.CSSProperties = {
  backgroundColor: "#fefce8",
  border: "1px solid #fde68a",
  borderRadius: "8px",
  padding: "12px 16px",
  textAlign: "center",
};

const warningText: React.CSSProperties = {
  color: "#92400e",
  fontSize: "13px",
  lineHeight: "20px",
  margin: 0,
};

const securityText: React.CSSProperties = {
  color: "#9ca3af",
  fontSize: "12px",
  lineHeight: "18px",
  margin: 0,
  textAlign: "center",
};

const footer: React.CSSProperties = {
  textAlign: "center",
  padding: "24px 0 0",
};

const footerText: React.CSSProperties = {
  color: "#9ca3af",
  fontSize: "13px",
  lineHeight: "20px",
  margin: "0 0 12px",
};

const footerLink: React.CSSProperties = {
  color: "#7c3aed",
  textDecoration: "none",
  fontWeight: "500",
};

const divider: React.CSSProperties = {
  borderColor: "#e5e7eb",
  margin: "16px 0",
};

const copyright: React.CSSProperties = {
  color: "#9ca3af",
  fontSize: "12px",
  margin: "0 0 8px",
};

const footerLinks: React.CSSProperties = {
  color: "#9ca3af",
  fontSize: "12px",
  margin: 0,
};
