import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "./components/Header"
import Footer from "./components/Footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ticketazo - Sorteos Online",
  description: "Participa en emocionantes sorteos online. Compra tu ticket y gana increíbles premios.",
  keywords: "sorteos, rifas, premios, tickets, juegos, suerte, ticketazo",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-gradient-to-br from-purple-50 to-blue-50 min-h-screen`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
