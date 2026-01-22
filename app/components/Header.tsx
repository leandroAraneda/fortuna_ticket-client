"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-3">
            <img src="/icon-backgroundless.png" alt="Ticketazo" className="h-25 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-purple-600 transition-colors">
              Inicio
            </Link>
            <Link href="/raffles" className="text-gray-700 hover:text-purple-600 transition-colors">
              Sorteos
            </Link>
            <Link href="/winners" className="text-gray-700 hover:text-purple-600 transition-colors">
              Ganadores
            </Link>
            <Link href="/how-it-works" className="text-gray-700 hover:text-purple-600 transition-colors">
              ¿Cómo funciona?
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Link href="/my-account">
              <Button
                size="sm"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                Mi Cuenta
              </Button>
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-purple-100">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 hover:text-purple-600 transition-colors">
                Inicio
              </Link>
              <Link href="/raffles" className="text-gray-700 hover:text-purple-600 transition-colors">
                Sorteos
              </Link>
              <Link href="/winners" className="text-gray-700 hover:text-purple-600 transition-colors">
                Ganadores
              </Link>
              <Link href="/how-it-works" className="text-gray-700 hover:text-purple-600 transition-colors">
                ¿Cómo funciona?
              </Link>
              <div className="flex flex-col space-y-2 pt-4">
                <Link href="/my-account">
                  <Button size="sm" className="bg-gradient-to-r from-purple-600 to-blue-600 w-full">
                    Mi Cuenta
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
