"use client"
import { useEffect, useState } from "react"
import { MobileMenu } from "./mobile-menu"
import Link from "next/link"

export function Navbar() {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        setIsVisible(true)
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav
      className={`fixed left-1/2 -translate-x-1/2 z-50 px-6 w-full max-w-7xl transition-all duration-700 ease-in-out ${
        isVisible ? "top-8 opacity-100" : "-top-24 opacity-0"
      }`}
    >
      <div className="bg-black/50 backdrop-blur-[120px] rounded-full px-8 py-3 flex items-center gap-8 shadow-lg border border-white/10 w-full">
        {/* Logo */}
        <div className="flex items-center">
          <button onClick={() => scrollToSection("top")} className="text-xl font-semibold text-white">
            ValidateAI
          </button>
        </div>

        <div className="hidden md:flex items-center justify-end gap-2 flex-1 pr-4">
          <div className="flex items-center gap-1 rounded-full border border-zinc-700 px-1 py-1">
            <button
              onClick={() => scrollToSection("capabilities")}
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white transition-colors rounded-full hover:bg-zinc-800"
            >
              Fonctionnalites
            </button>
            <button
              onClick={() => scrollToSection("features")}
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white transition-colors rounded-full hover:bg-zinc-800"
            >
              Avantages
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white transition-colors rounded-full hover:bg-zinc-800"
            >
              Temoignages
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white transition-colors rounded-full hover:bg-zinc-800"
            >
              Tarifs
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white transition-colors rounded-full hover:bg-zinc-800"
            >
              FAQ
            </button>
          </div>
          <Link href="/login" className="px-4 py-2 text-sm text-zinc-300 hover:text-white transition-colors">
            Connexion
          </Link>
          <Link
            href="/signup"
            className="px-[18px] py-[10px] rounded-full border border-[#5100fd] bg-[#5100fd]/50 text-white font-medium hover:scale-105 transition-transform duration-500"
          >
            Commencer
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="flex md:hidden items-center justify-end flex-1 pr-4">
          <MobileMenu />
        </div>
      </div>
    </nav>
  )
}
