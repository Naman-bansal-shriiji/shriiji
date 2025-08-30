// app/contact/page.tsx
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ContactSection from "@/components/sections/contact-section"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us - Shriiji Detergents",
  description: "Get in touch with Shriiji Detergents for product inquiries, feedback, or partnership opportunities.",
  robots: "index, follow",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <Navbar />
      <ContactSection />
      <Footer />
    </main>
  )
}
