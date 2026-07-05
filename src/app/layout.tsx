import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers/Providers"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://dineos.eozka.com"),
  title: {
    default: "Eozka DineOS - Premium Restaurant Management System",
    template: "%s | Eozka DineOS",
  },
  description: "Premium restaurant management SaaS showcase for orders, kitchen, tables, POS, inventory, CRM, staff, reports, and settings.",
  keywords: ["restaurant management system", "restaurant POS", "kitchen display", "table management", "inventory", "CRM", "SaaS"],
  authors: [{ name: "Eozka" }],
  creator: "Eozka",
  publisher: "Eozka",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dineos.eozka.com",
    siteName: "Eozka DineOS",
    title: "Eozka DineOS - Premium Restaurant Management System",
    description: "A polished restaurant operating system showcase covering service, kitchen, billing, inventory, CRM, staff, and analytics.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Eozka DineOS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eozka DineOS",
    description: "Premium Restaurant Management System for modern restaurants",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.variable} font-sans antialiased min-h-screen bg-background text-foreground`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
