import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ConfigProvider } from "antd"
import { AuthProvider } from "@/lib/auth-context"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "PropElite - Premium Real Estate Platform",
  description: "Connecting Dreams with Properties - Your premier destination for luxury real estate",
  generator: "PropElite",
}

const antdTheme = {
  token: {
    colorPrimary: "#1890ff",
    colorSuccess: "#52c41a",
    colorWarning: "#fa8c16",
    colorError: "#ff4d4f",
    borderRadius: 6,
    fontFamily: "var(--font-geist-sans)",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          <ConfigProvider theme={antdTheme}>
            <AuthProvider>{children}</AuthProvider>
          </ConfigProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
