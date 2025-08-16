"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Sparkles } from "lucide-react"
import Image from "next/image"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-luxury"
          : "bg-background/95 backdrop-blur-sm border-b border-border"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 group">
            <div className="relative">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20novacar.jpg-3A2kgz7B2i97H4r2ktIJEB51l7dVm2.jpeg"
                alt="NOVACAR Logo"
                width={64}
                height={64}
                className="rounded-2xl shadow-lg group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="font-heading font-black text-2xl text-foreground group-hover:text-secondary transition-colors">
                NOVA<span className="gradient-text">CAR</span>
              </h1>
              <div className="flex items-center gap-2">
                <Sparkles className="h-3 w-3 text-secondary" />
                <p className="font-body text-sm text-muted-foreground font-medium">Service Premium</p>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {["Accueil", "Services", "Tarifs", "Galerie", "Contact"].map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace("é", "e")}`}
                className="font-heading font-medium text-foreground hover:text-secondary transition-all duration-300 relative group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="font-heading font-semibold border-2 hover:border-secondary hover:text-secondary transition-all duration-300 bg-transparent"
              asChild
            >
              <a href="tel:0624668606" className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>06 24 66 86 06</span>
              </a>
            </Button>
            <Button
              className="font-heading font-semibold bg-secondary hover:bg-secondary/90 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              asChild
            >
              <a href="#contact">Devis Premium</a>
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="md:hidden hover:bg-secondary/10 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-6 pb-6 border-t border-border/50 pt-6 animate-fade-in-up">
            <div className="flex flex-col space-y-4">
              {["Accueil", "Services", "Tarifs", "Galerie", "Contact"].map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace("é", "e")}`}
                  className="font-heading font-medium text-foreground hover:text-secondary transition-colors py-2 px-4 rounded-lg hover:bg-secondary/5"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="flex flex-col space-y-3 pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="font-heading font-semibold border-2 bg-transparent"
                  asChild
                >
                  <a href="tel:0624668606" className="flex items-center justify-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <span>06 24 66 86 06</span>
                  </a>
                </Button>
                <Button className="font-heading font-semibold bg-secondary hover:bg-secondary/90" asChild>
                  <a href="#contact">Devis Premium</a>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
