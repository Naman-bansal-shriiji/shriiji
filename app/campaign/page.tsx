import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import CampaignSection from "@/components/sections/campaign-section"
import { Suspense } from "react"
import LoadingSpinner from "@/components/ui/loading-spinner"

export default function CampaignPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <Suspense fallback={<LoadingSpinner />}>
        <CampaignSection />
      </Suspense>
      <Footer />
    </main>
  )
}
