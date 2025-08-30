import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ProductsSection from "@/components/sections/products-section"

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <ProductsSection />
      <Footer />
    </main>
  )
}
