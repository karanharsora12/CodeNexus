import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AppShell } from "@/components/layout/app-shell"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    template: "%s | DevNexus",
    default: "DevNexus - Where Developers Connect",
  },
  description: "A modern developer community platform.",
  openGraph: {
    type: "website",
    siteName: "DevNexus",
    title: "DevNexus - Where Developers Connect",
    description: "A modern developer community platform.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevNexus - Where Developers Connect",
    description: "A modern developer community platform.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  )
}
