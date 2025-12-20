import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LenisProvider } from "@/components/lenis-provider"
import { UserProvider } from "@/context/user-context"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  title: "ValidateAI - Validez votre idée business avec l'IA",
  description:
    "Analysez le potentiel de votre projet business en quelques minutes grâce à l'IA et aux données de marché en temps réel.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="dark">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        <UserProvider>
          <LenisProvider>{children}</LenisProvider>
        </UserProvider>
        <Analytics />
      </body>
    </html>
  )
}
