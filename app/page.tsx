import { Suspense } from "react"
import Navbar from "@/components/navbar"
import Section from "@/components/section"
import Footer from "@/components/footer"
import HomeSection from "@/components/sections/home-section"
import ProductsSection from "@/components/sections/products-section"
import FeaturesSection from "@/components/sections/features-section"
import CampaignSection from "@/components/sections/campaign-section"
import ContactSection from "@/components/sections/contact-section"
import LoadingSpinner from "@/components/ui/loading-spinner"
import PageTransition from "@/components/page-transition"
import ScrollReveal from "@/components/scroll-reveal"
import CardGrid from "@/components/ui/card_grid";
import AboutUs from "@/components/sections/about-section"
// import FeatureSection from "@/components/ui/FeatureSection"
import CarouselComponent from "@/components/carousel/Carousel"

export default function Home() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        <Navbar />
     <Section
  id="home"
  className="dark:text-white w-full h-[115vh] sm:h-[85vh] md:h-[120vh] bg-cover bg-center mt-34"
  style={{
    backgroundImage: "url('/images/homebg3.svg')",
    backgroundRepeat: "no-repeat",
    backgroundColor: "#a68bd5",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="h-[115vh] sm:h-[85vh] md:h-screen pb-[-50rem] m-0">
    <HomeSection />
  </div>
</Section>




        <Suspense fallback={<LoadingSpinner />}>
          <Section id="aboutus" className="bg-[#3B0B66] dark:bg- gray-900 dark:text-[#ffff]">
            <ScrollReveal>
              <AboutUs />
            </ScrollReveal>
          </Section>
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <Section id="products" className="bg-[#a68bd5] dark:bg- gray-900 dark:text-[#ffff]">
            <ScrollReveal>
              <ProductsSection />
            </ScrollReveal>
          </Section>
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <CarouselComponent />
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <Section id="features" className=" bg-[#a68bd5] dark:text-white  dark:bg-gray-800">
            <div className="text-center  mb-[-2rem] mt-[-3rem]">
        <h2 className="text-4xl md:text-7xl font-lobster mb-2 text-dark-purple ">Features </h2>
        <div className="w-[150px] sm:[75px]  h-1 bg-dark-purple dark:bg-light-purple mx-auto mb-6"></div>
      </div>
            {/* <ScrollReveal direction="right" delay={0}> */}
              <CardGrid />
            {/* </ScrollReveal> */}
          </Section>
        </Suspense>
        
      

        {/* <Suspense fallback={<LoadingSpinner />}>
          <Section id="features" className=" bg-[#a68bd5] dark:text-white  dark:bg-gray-800">
            <div className="text-center  mb-[-2rem] mt-[-3rem]">
        <h2 className="text-3xl md:text-7xl font-lobster mb-2 text-dark-purple ">Features </h2>
        <div className="w-[150px] h-1 bg-dark-purple dark:bg-light-purple mx-auto mb-6"></div>
      </div>
            <ScrollReveal direction="right" delay={0.2}>
              <FeatureSection />
            </ScrollReveal>
          </Section>
        </Suspense> */}

        <Suspense fallback={<LoadingSpinner />}>
          {/* <Section id="" className="bg-dark-purple dark:bg-gray-900"> */}
          <Section
            id="campaign"
            className="dark:text-white"
            style={{
            backgroundImage: "url('/images/partnerpagebg.svg')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",      // ← scales to fit entirely
            backgroundPosition: "center",
            // backgroundColor: "#a68bd5",     // fallback color for bars
            minHeight: "100vh",
            width: "100%",
  }}>
            <ScrollReveal direction="right" delay={0.3}>
              <CampaignSection />
            </ScrollReveal>
          </Section>
        </Suspense>

  <Suspense fallback={<LoadingSpinner />}>
    <Section
      id="contact"
      className="bg-[#270634] dark:bg-gray-900"
      style={{
    backgroundImage:
      "linear-gradient(rgba(39, 6, 52, 0.6), rgba(39, 6, 52, 0.6)), url('/images/contactus_bg.svg')",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    width: "100%",
  }}
    >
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