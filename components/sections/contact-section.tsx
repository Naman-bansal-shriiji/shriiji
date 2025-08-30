"use client"

import type React from "react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { motion } from "framer-motion"

export default function CampaignSection() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: "Application Submitted",
          description: "Thank you for your interest! We'll get back to you soon.",
        })

        setFormData({
          name: "",
          email: "",
          phone: "",
          location: "",
          message: "",
        })
      } else {
        throw new Error("Form submission failed.")
      }
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your application. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    // Added 'py-12 px-4' for overall section padding.
    // Removed 'mr-0' as it's not needed with proper layout.
    <div id="contact" className="py- px-4">
      <div className="text-center mb-16 md:mb-24 mt-8 md:mt-[-2rem]">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          // Adjusted font sizes for better responsiveness
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-lobster mb-4 text-white dark:text-white"
        >
          Contact Us For Partner
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "9rem" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-1 bg-white dark:bg-light-purple mx-auto mb-9"
        ></motion.div>
      </div>

      {/* Replaced absolute positioning with a responsive grid layout.
          On small screens (default), it's a single column.
          On medium screens (md:), it becomes two columns.
          'max-w-6xl mx-auto' centers the grid and limits its maximum width.
          'gap-8' provides spacing between the two columns/stacked items. */}
      <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto gap-20">
        {/* Contact Information Box */}
        {/* Removed fixed width/height and absolute positioning.
            'w-full' ensures it takes full width on mobile.
            'p-6 md:p-8' provides responsive padding. */}
        <div className="w-full bg-white rounded-2xl shadow-2xl p-6 md:p-8">
          {/* <h1 className="text-[#270634] text-3xl sm:text-5xl text-center font-releway font-semibold mt-4 mb-8">Get In Touch</h1>
          <h2 className="text-white text-xl sm:text-3xl font-bold font-releway mb-4">Shriiji Chemical <br/> Industries</h2>
          <h3 className="text-white text-base sm:text-2xl font-madimione mb-2">Site No. 2, Kidwai Nagar,<br/> Kanpur (U.P) </h3>
          <h3 className="text-white text-base sm:text-2xl font-releway mb-2"> +91 89891 16888</h3>
          <h3 className="text-white text-base sm:text-2xl font-releway mb-6">info@shriiji.in</h3>
          <h3 className="text-white text-base sm:text-2xl italic mb-4">Follow Us On :-</h3> */}

          <h2 className="text-4xl text-[#270634] sm:text-5xl lg:text-6xl font-bold mb-4">
            Let's get in touch
          </h2>
          <p className="text-lg text-[#270634] leading-relaxed mb-8">
            We're open for any suggestion or just to have a chat.
          </p>

          {/* Contact Details with icons */}
          <div className="space-y-6 text-[#270634]">
            <div className="flex items-start">
              <i className="fas fa-map-marker-alt h-6 w-6 mr-3 mt-1"></i>
              <div>
                <p className="text-sm font-medium">Address:</p>
                <p>Site No. 2, Kidwai Nagar, Kanpur (U.P)</p>
              </div>
            </div>
            <div className="flex items-start">
              <i className="fas fa-phone h-6 w-6 mr-3 mt-1"></i>
              <div>
                <p className="text-sm font-medium">Phone:</p>
                <p>+91 89891 16888</p>
              </div>
            </div>
            <div className="flex items-start">
              <i className="fas fa-envelope h-6 w-6 mr-3 mt-1"></i>
              <div>
                <p className="text-sm font-medium">Email:</p>
                <p>info@shriiji.in</p>
              </div>
            </div>
            <div className="flex items-start">
              <i className="fas fa-globe h-6 w-6 mr-3 mt-1"></i>
              <div>
                <p className="text-sm font-medium">Website:</p>
                <p>shriiji.in</p>
              </div>
            </div>
          </div>



          <div className="flex space-x-10 justify-center md:justify-center mt-[2rem]"> {/* Adjusted spacing and alignment */}
            <a href="https://www.facebook.com/shriijidetergent" target="_blank" rel="noopener noreferrer">
              <img
                src="/images/face.png"
                className="w-9 h-9" // Adjusted size for better mobile display
                alt="Facebook Icon"
              />
            </a>
            <a href="https://www.instagram.com/shriijidetergent/" target="_blank" rel="noopener noreferrer">
              <img
                src="/images/instagram.png"
                className="w-9 h-9" // Adjusted size for better mobile display
                alt="Instagram Icon"
              />
            </a>
          </div>
        </div>

        {/* Partner Form */}
        {/* Removed fixed width/height and absolute positioning.
            'w-full' ensures it takes full width on mobile.
            'p-6 md:p-8' provides responsive padding. */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          id="partner-form"
          className="w-full bg-[#f1f1f1] dark:bg-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl"
        >
          <form className="space-y-4 " onSubmit={handleSubmit}> {/* Increased space-y for better form readability */}
            <InputField label="Name"  name="name" value={formData.name} onChange={handleChange} required />
            <InputField label="Email" name="email" value={formData.email} onChange={handleChange} type="email" required />
            <InputField label="Phone" name="phone" value={formData.phone} onChange={handleChange} required />
            <InputField label="City & State" name="location" value={formData.location} onChange={handleChange} required />
            <div className="space-y-2">
              <label htmlFor="message" className="text-xl font-medium text-gray-700 dark:text-gray-300">
                Additional Information
              </label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us more about your business..."
                rows={4}
                className="dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                className="w-full bg-dark-purple hover:bg-[#270634] dark:bg-light-purple dark:text-dark-purple"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

type InputFieldProps = {
  label: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
  type?: string
}

function InputField({ label, name, value, onChange, required = false, type = "text" }: InputFieldProps) {
  return (
    <>
    <div className="space-y-2">
      <label htmlFor={name} className="text-xl font-medium text-gray-700 dark:text-gray-300">
        {label}*
      </label>
      <Input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="dark:bg-gray-700 dark:border-gray-600"
      />
    </div>
    </>
  )
}
