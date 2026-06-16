'use client'

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-muted">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-playfair text-2xl font-bold text-primary">
          Portions
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/#menu" className="text-foreground hover:text-primary transition-colors">
            Menu
          </Link>
          <Link href="/#location" className="text-foreground hover:text-primary transition-colors">
            Location
          </Link>
          <Link href="/#contact" className="text-foreground hover:text-primary transition-colors">
            Contact
          </Link>
        </nav>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-surface border-t border-muted">
          <nav className="flex flex-col p-4 gap-4">
            <Link href="/#menu" onClick={() => setIsMenuOpen(false)} className="text-foreground hover:text-primary transition-colors">
              Menu
            </Link>
            <Link href="/#location" onClick={() => setIsMenuOpen(false)} className="text-foreground hover:text-primary transition-colors">
              Location
            </Link>
            <Link href="/#contact" onClick={() => setIsMenuOpen(false)} className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}