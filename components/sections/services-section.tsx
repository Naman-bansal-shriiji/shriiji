import { Code, Layout, Smartphone, Zap, Globe, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ServicesSection() {
  const services = [
    {
      icon: <Layout className="h-10 w-10 text-purple-600" />,
      title: "Web Design",
      description: "Modern, responsive designs that look great on all devices and screen sizes.",
    },
    {
      icon: <Code className="h-10 w-10 text-purple-600" />,
      title: "Web Development",
      description: "Clean, efficient code using the latest technologies and best practices.",
    },
    {
      icon: <Smartphone className="h-10 w-10 text-purple-600" />,
      title: "Mobile Responsive",
      description: "Websites that adapt perfectly to any device, from desktops to smartphones.",
    },
    {
      icon: <Zap className="h-10 w-10 text-purple-600" />,
      title: "Performance Optimization",
      description: "Fast-loading websites optimized for the best user experience.",
    },
    {
      icon: <Globe className="h-10 w-10 text-purple-600" />,
      title: "SEO Friendly",
      description: "Built with search engines in mind to help improve your visibility online.",
    },
    {
      icon: <Shield className="h-10 w-10 text-purple-600" />,
      title: "Accessibility",
      description: "Inclusive design that ensures your website is usable by everyone.",
    },
  ]

  return (
    <div className="py-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
        <div className="w-20 h-1 bg-purple-600 mx-auto mb-6"></div>
        <p className="max-w-2xl mx-auto text-gray-700 dark:text-gray-300">
          We offer a comprehensive range of web development services to help you build a strong online presence with
          modern technologies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="pb-2">
              <div className="mb-4">{service.icon}</div>
              <CardTitle>{service.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-700 dark:text-gray-300 text-base">
                {service.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
