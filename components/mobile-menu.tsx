"use client"

import { Menu, X } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    setIsOpen(false)
    setTimeout(() => {
      const section = document.getElementById(sectionId)
      if (section) {
        section.scrollIntoView({ behavior: "smooth" })
      }
    }, 300)
  }

  return (
    <>
      <button
        className="p-2 text-white hover:text-zinc-300 transition-colors"
        aria-label="Menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="fixed inset-0 top-20 bg-black/95 backdrop-blur-xl z-40">
          <div className="container mx-auto px-6 py-8">
            <nav className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("capabilities")}
                className="text-left text-xl text-zinc-300 hover:text-white py-3 border-b border-zinc-800 transition-colors"
              >
                Fonctionnalites
              </button>
              <button
                onClick={() => scrollToSection("features")}
                className="text-left text-xl text-zinc-300 hover:text-white py-3 border-b border-zinc-800 transition-colors"
              >
                Avantages
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-left text-xl text-zinc-300 hover:text-white py-3 border-b border-zinc-800 transition-colors"
              >
                Temoignages
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="text-left text-xl text-zinc-300 hover:text-white py-3 border-b border-zinc-800 transition-colors"
              >
                Tarifs
              </button>
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="text-left text-xl text-zinc-300 hover:text-white py-3 border-b border-zinc-800 transition-colors"
              >
                Connexion
              </Link>
              <Link
                href="/signup"
                onClick={() => setIsOpen(false)}
                className="mt-4 w-full py-4 rounded-full bg-[#5100fd] text-white font-medium hover:bg-[#6610ff] transition-colors text-center block"
              >
                Commencer gratuitement
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
