import type React from "react"
import type { Metadata } from "next"
import { Inter, Dancing_Script, Comfortaa } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const dancing = Dancing_Script({ subsets: ["latin"], variable: "--font-dancing" })
const comfortaa = Comfortaa({ subsets: ["latin"], variable: "--font-comfortaa" })

export const metadata: Metadata = {
  title: "Her Happy Place ❤️",
  description: "A special birthday gift made with love",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${dancing.variable} ${comfortaa.variable} font-sans bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 min-h-screen`}
      >
        <Navbar />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  )
}
