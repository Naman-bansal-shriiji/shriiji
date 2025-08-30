"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Menu, X, Sun, Moon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useTheme } from "next-themes"
import Link from "next/link"

import LOGO from "../public/LOGO 1.png"

const navLinks = [
  { href: "#aboutus", label: "About Us" },
  { href: "#products", label: "Products" },
  { href: "#features", label: "Features" },
  { href: "#campaign", label: "Partner" },
  { href: "#contact", label: "Contact Us" },
  // {href:"#"},
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Ensure component is mounted to avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      // Update navbar style on scroll
      setScrolled(window.scrollY > 10)

      // Update active section based on scroll position
      const sections = document.querySelectorAll("section[id]")
      const scrollPosition = window.scrollY + 100

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop
        const sectionHeight = (section as HTMLElement).offsetHeight
        const sectionId = section.getAttribute("id") || ""

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId)
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const targetId = href.replace("#", "")
    const element = document.getElementById(targetId)

    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setActiveSection(targetId)
      setIsMenuOpen(false)
    }
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 text-white",
        scrolled ? "shadow-md" : "",
      )}
      style={{ backgroundColor: "#270634" }}
    >
      <div className="container mx-auto px-0 ">
        <nav className="flex items-center justify-between h-30 md:h-30">
        <Link href="#home" className="text-xl font-bold text-purple-600 dark:text-purple-400 mt-[1rem]">
          <img src={LOGO.src} alt="" className="h-[4rem] w-auto mt-0 mb-4 ml-[2rem]" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <ul className="flex space-x-6 mr-[3rem]">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => handleNavLinkClick(e, href)}
                    className={cn(
                      "text-l font-raleway font-bold transition-colors hover:text-light-purple mr-[10px]",
                      activeSection === href.replace("#", "") ? "text-light-purple" : "text-white",
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="flex items-center lg:hidden">
            {/* {mounted && (
              <button
                onClick={toggleTheme}
                className="p-2 text-white hover:text-light-purple"
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            )} */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="ml-2 p-2 text-white hover:text-light-purple"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-dark-purple shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <ul className="space-y-4">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => handleNavLinkClick(e, href)}
                    className={cn(
                      "block py-2 text-sm font-medium transition-colors hover:text-light-purple",
                      activeSection === href.replace("#", "") ? "text-light-purple" : "text-white",
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  )
}
