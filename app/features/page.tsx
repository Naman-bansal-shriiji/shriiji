import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import FeaturesSection from "@/components/sections/features-section"

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <FeaturesSection />
      <Footer />
    </main>
  )
}
