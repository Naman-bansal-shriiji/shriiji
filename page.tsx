import { Suspense } from "react"
import Navbar from "@/components/navbar"
import Section from "@/components/section"
import Footer from "@/components/footer"
import HomeSection from "@/components/sections/home-section"
import ProductsSection from "@/components/sections/products-section"
// import FeaturesSection from "@/components/sections/features-section"
import CampaignSection from "@/components/sections/campaign-section"
import ContactSection from "@/components/sections/contact-section"
import LoadingSpinner from "@/components/ui/loading-spinner"
import PageTransition from "@/components/page-transition"
import ScrollReveal from "@/components/scroll-reveal"
import CardGrid from "@/components/ui/card_grid";
import AboutUs from "@/components/sections/about-section"
import FeatureSection from "@/components/ui/FeatureSection"


export default function Home() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        <Navbar />
        <Section id="home" className="bg-[#f5dff6] dark:text-white  dark:bg-gray-800">
          <HomeSection />
        </Section>

        <Suspense fallback={<LoadingSpinner />}>
          <Section id="aboutus" className="bg-[#3B0B66] dark:bg- gray-900 dark:text-[#ffff]">
            <ScrollReveal>
              <AboutUs />
            </ScrollReveal>
          </Section>
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <Section id="products" className="bg-white dark:bg- gray-900 dark:text-[#ffff]">
            <ScrollReveal>
              <ProductsSection />
            </ScrollReveal>
          </Section>
        </Suspense>

        {/* <Suspense fallback={<LoadingSpinner />}>
          <Section id="features" className="bg-light-purple/30 dark:bg-gray-800">
            <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-dark-purple ">Features </h2>
        <div className="w-20 h-1 bg-dark-purple dark:bg-light-purple mx-auto mb-6"></div>
      </div>
            <ScrollReveal direction="right" delay={0.2}>
              <CardGrid />
            </ScrollReveal>
          </Section>
        </Suspense> */}

        <Suspense fallback={<LoadingSpinner />}>
          <Section id="features" className="bg-[#f5dff6] dark:text-white  dark:bg-gray-800">
            <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-dark-purple ">Features </h2>
        <div className="w-20 h-1 bg-dark-purple dark:bg-light-purple mx-auto mb-6"></div>
      </div>
            <ScrollReveal direction="right" delay={0.2}>
              <FeatureSection />
            </ScrollReveal>
          </Section>
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <Section id="campaign" className="bg-white dark:bg-gray-900">
            <ScrollReveal direction="left" delay={0.3}>
              <CampaignSection />
            </ScrollReveal>
          </Section>
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <Section id="contact" className="bg-white dark:bg-gray-900">
            <ScrollReveal direction="up" delay={0.4}>
              <ContactSection />
            </ScrollReveal>
          </Section>
        </Suspense>

        <Footer />
      </main>
    </PageTransition>
  )
}
