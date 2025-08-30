"use client"

import type React from "react"
import { useState } from "react"
import { Shield, DollarSign, Megaphone, MapPin, X } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
// import { useToast } from "@/components/ui/use-toast"
import { motion, AnimatePresence } from "framer-motion"

export default function CampaignSection() {

  const [activeCard, setActiveCard] = useState<number | null>(null)
  

  const campaignPoints = [
    {
      icon: <MapPin className="h-10 w-10 text-dark-purple dark:text-light-purple" />,
      title: "Exclusive Distribution Rights",
      description:
        "Grow with us in your region. Gain a strong monopoly, increase your profit potential, and become a key distribution partner.",
      expandedDescription: `Secure your territory and build a lasting business with our exclusive distribution model:
      
      • Protected geographical territories with legal agreements
      • First access to new product launches and innovations
      • Territory-specific growth strategies and support
      • Collaborative expansion planning
      
      We believe in building strong, exclusive relationships with our distribution partners. When you succeed in your territory, we all succeed.`,
    },
    {
      icon: <Megaphone className="h-10 w-10 text-dark-purple dark:text-light-purple" />,
      title: "Marketing & Support",
      description:
        "Our dedicated marketing team is always working on innovative local campaigns to promote visibility and increase demand.",
      expandedDescription: `We don't just provide products - we provide comprehensive marketing support:
      
      • Custom marketing materials tailored to your region
      • Digital marketing campaigns to drive local awareness
      • Point-of-sale displays and merchandising solutions
      • Regular training sessions for your sales team
      
      Our marketing experts work closely with distributors, wholesaler and retail partners to create strategies that resonate with local consumers and drive sales growth in your territory.`,
    },
    {
      icon: <DollarSign className="h-10 w-10 text-dark-purple dark:text-light-purple" />,
      title: "Attractive Profit Margins",
      description:
        "Competitive pricing designed for better profitability. We offer better deals than most competing brands and are committed to growing profits together.",
      expandedDescription: `Partner with us for exceptional profit potential that grows your business:
      
      • 5-10% higher margins compared to industry standards
      • Volume-based incentive programs that reward growth
      • Seasonal promotional support to drive sales
      • Flexible payment terms for distributors
      • Transparent pricing structure with no hidden costs
      • Regular market analysis to stay competitive
      
      Our business model is designed to ensure that your success is our success. We provide the tools, pricing, and support needed to maximize your returns on investment.`,
    },
    {
      icon: <Shield className="h-10 w-10 text-dark-purple dark:text-light-purple" />,
      title: "Quality Assurance",
      description:
        "Everyday essential with repeat purchases.No STPP, no harsh fillers. A fast-moving essential with natural fragrance and strong repeat demand.",
      expandedDescription: `Our commitment to quality is unmatched in the industry. Each product undergoes rigorous testing to ensure it meets our high standards.
      
      • No STPP, no harsh fillers. 
      • Premium ingredients sourced from trusted suppliers
      • Eco-friendly formulations that are gentle on fabrics
      • Consistent performance batch after batch
      • Long-lasting fragrance that customers love
      
      Join us in delivering excellence to households across the region. Our quality assurance team works tirelessly to maintain the standards that have made our products household favorites.`,
    },
  ]



  return (
    // Added 'px-4' for horizontal padding on all screen sizes to prevent content from touching edges.
    // The 'relative' class is good for positioning children within this container.
    <div className="py-12 px-4 relative">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          // Changed 'mt-[-4rem]' to 'md:mt-[-4rem]'.
          // This ensures the negative margin only applies on medium screens and up,
          // preventing potential overlap or awkward spacing on smaller mobile devices.
          className="text-3xl md:text-7xl font-lobster md:mt-[-4rem] mb-4 text-white"
        >
          Why Partner with Us?
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          // animate={{ width: "5rem" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-1 bg-white dark:bg-light-purple mx-auto mb-8"
        ></motion.div>
      </div>

      {/* The grid layout is already responsive:
          'grid-cols-1' for mobile (stacks items vertically)
          'md:grid-cols-2' for medium screens and up (two columns)
          'gap-8' provides consistent spacing between grid items. */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 relative">
        {campaignPoints.map((point, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="relative"
          >
            <Card
              className={`border-none shadow-lg transition-all duration-300 dark:bg-gray-800 h-full ${
                activeCard === index ? "ring-2 ring-dark-purple dark:ring-light-purple" : "hover:shadow-xl"
              }`}
              onClick={() => setActiveCard(index)}
            >
              <CardContent className="p-6">
                <div className="mb-4">{point.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-dark-purple dark:text-white">{point.title}</h3>
                <p className="text-gray-700 dark:text-gray-300">{point.description}</p>
                <div className="mt-2 text-sm text-dark-purple dark:text-light-purple">Click to learn more</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        
          
        <AnimatePresence>
          {activeCard !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              // The modal overlay is inherently responsive due to 'fixed inset-0'.
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
              onClick={() => setActiveCard(null)}
            >
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                // The modal content itself is responsive with 'max-w-2xl w-full'.
                // This ensures it takes full width on small screens and caps at 2xl on larger ones.
                className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full p-6 relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setActiveCard(null)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <X className="h-6 w-6" />
                </button>

                <div className="flex items-center mb-4">
                  <div className="mr-4 p-3 bg-light-purple/20 rounded-full">{campaignPoints[activeCard].icon}</div>
                  <h3 className="text-2xl font-bold text-dark-purple dark:text-white">
                    {campaignPoints[activeCard].title}
                  </h3>
                </div>

                <div className="prose dark:prose-invert max-w-none">
                  <p className="whitespace-pre-line text-gray-700 dark:text-gray-300">
                    {campaignPoints[activeCard].expandedDescription}
                  </p>
                </div>

                <div className="mt-6 flex justify-end">
                  <Button onClick={() => setActiveCard(null)} variant="outline" className="mr-2">
                    Close
                  </Button>
                  <Button
                    className="bg-dark-purple hover:bg-dark-purple/90 dark:bg-light-purple dark:text-white dark:hover:bg-light-purple/90"
                    onClick={() => {
                      setActiveCard(null)
                      const formElement = document.getElementById("contact")
                      if (formElement) {
                        formElement.scrollIntoView({ behavior: "smooth" })
                      }
                    }}
                  >
                    Become a Partner
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
