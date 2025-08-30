import type { Metadata } from "next"
import localFont from "next/font/local"
import { Lobster } from "next/font/google"
import { Arya } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import OrientationWarning from "@/components/orientationwarning"

// Load Gotham font (local)
const gotham = localFont({
  src: [
    {
      path: "../public/fonts/gotham-book-webfont.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/gotham-medium-webfont.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/gotham-bold-webfont.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-gotham",
})

// Load Lobster font from Google
const lobster = Lobster({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lobster",
})

// Load Arya font
const arya = Arya({
  subsets: ["latin"],
  weight: ["400", "700"], // Regular & Bold
})

export const metadata: Metadata = {
  title: "Shriiji Detergents - India's faviorite",
  description:
    "Shrijii Detergent Powder – A Unique Blend of Floral Freshness & Powerful Cleaning",
  keywords: ["Detergent", "Shriiji", "Cleaning", "Laundry", "Floral Freshness"],
  generator: "v0.dev",
  icons: {
    icon: "/images/LOGO  2.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${gotham.variable} ${lobster.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {/* Wrap site inside OrientationWarning */}
          <OrientationWarning>
            {children}
          </OrientationWarning>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
