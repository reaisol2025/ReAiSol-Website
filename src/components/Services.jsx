"use client";

import React, { useRef, useState } from "react";
import {
  X,
  Code,
  Smartphone,
  ShoppingCart,
  Brain,
  BarChart3,
  Settings,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { motion, useInView } from "framer-motion";

const servicesInfo = [
  {
    title: "Custom Web Development",
    description: "Tailored websites built for your business needs",
    details:
      "Full-stack web development using modern technologies like React, Node.js, and databases. From simple landing pages to complex web applications.",
    timeline: "2-6 weeks",
    technologies: ["React", "Node.js", "MongoDB", "AWS", "TypeScript"],
    includes: [
      "Responsive design for all devices",
      "Backend development with Node.js, Python, or PHP",
      "API development and integration",
      "Content management systems",
      "Modern JavaScript frameworks (React, Vue, Angular)",
      "Database design and optimization",
      "Performance optimization and SEO",
      "Progressive web applications (PWA)",
    ],
    projects: [
      "Corporate portfolio website with CMS",
      "Real estate listing platform",
      "Restaurant ordering system",
    ],
    icon: Code,
    iconBg: "bg-blue-500",
    hover: "hover:bg-blue-50",
  },
  {
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications",
    details:
      "iOS and Android app development using React Native and Flutter. Creating user-friendly mobile experiences that engage your customers.",
    timeline: "4–10 weeks",
    technologies: ["React Native", "Flutter", "Firebase", "iOS", "Android"],
    includes: [
      "Cross-platform development (iOS & Android)",
      "User-friendly interface design",
      "App store optimization and deployment",
      "Payment gateway integration",
      "Native mobile app development",
      "Push notifications and real-time updates",
      "Offline functionality",
      "Social media integration",
    ],
    projects: ["Vivaham", "Food delivery app", "Social media community app"],
    icon: Smartphone,
    iconBg: "bg-purple-500",
    hover: "hover:bg-purple-200",
  },
  {
    title: "E-commerce Solutions",
    description: "Complete online store development and management",
    details:
      "Build powerful e-commerce platforms with payment processing, inventory management, and customer analytics to grow your online business.",
    timeline: "8–14 weeks",
    technologies: ["Shopify", "WooCommerce", "Magento", "React", "Node.js"],
    includes: [
      "Custom e-commerce platform development",
      "Inventory management systems",
      "Customer analytics and reporting",
      "Mobile-responsive design",
      "Payment gateway integration (Stripe, PayPal)",
      "Order tracking and management",
      "Multi-language and currency support",
      "SEO optimization for products",
    ],
    projects: [
      "Fashion boutique online store",
      "Electronics marketplace",
      "B2B wholesale platform",
    ],
    icon: ShoppingCart,
    iconBg: "bg-green-500",
    hover: "hover:bg-green-200",
  },
  {
    title: "AI Applications",
    description: "Smart solutions powered by artificial intelligence",
    details:
      "Build intelligent applications that improve decision-making, automate tasks, and provide personalized user experiences using machine learning and AI tools.",
    timeline: "2–4 weeks",
    technologies: ["N8N", "TensorFlow", "OpenAI", "LangChain", "HuggingFace"],
    includes: [
      "Custom AI chatbot development",
      "Recommendation systems",
      "Text and image generation",
      "Predictive analytics dashboards",
      "Document automation with NLP",
      "Speech-to-text and voice integration",
      "Machine learning model integration",
      "AI workflow automation",
    ],
    projects: [
      "AI Resume Builder",
      "AI Content Creator",
      "N8N Workflows for a RealEstate clients",
    ],
    icon: Brain,
    iconBg: "bg-orange-500",
    hover: "hover:bg-orange-200",
  },
  {
    title: "Digital Marketing",
    description: "SEO optimization and digital marketing solutions",
    details:
      "Improve your online presence with SEO, social media integration, analytics tracking, and digital marketing strategies.",
    timeline: "4–8 weeks",
    technologies: [
      "Google Analytics",
      "SEMrush",
      "Mailchimp",
      "Facebook Ads",
      "Google Ads",
    ],
    includes: [
      "Search engine optimization (SEO)",
      "Social media integration",
      "Email marketing automation",
      "Local SEO for businesses",
      "Google Analytics and tracking setup",
      "Content marketing strategy",
      "Conversion rate optimization",
      "Performance monitoring and reporting",
    ],
    projects: [
      "SEO optimization for law firm",
      "Social media campaign for restaurant",
      "Email marketing for SaaS company",
    ],
    icon: BarChart3,
    iconBg: "bg-pink-500",
    hover: "hover:bg-pink-200",
  },
  {
    title: "Maintenance & Support",
    description: "Ongoing support and maintenance services",
    details:
      "Regular updates, security patches, performance optimization, and technical support to keep your digital assets running smoothly.",
    timeline: "Ongoing",
    technologies: [
      "Monitoring Tools",
      "Security Software",
      "Cloud Hosting",
      "CDN",
      "SSL",
    ],
    includes: [
      "Regular security updates and patches",
      "Backup and disaster recovery",
      "Content updates and modifications",
      "Server management and hosting",
      "Performance monitoring and optimization",
      "24/7 technical support",
      "Bug fixes and troubleshooting",
      "Monthly performance reports",
    ],
    projects: [
      "WordPress maintenance",
      "E-commerce security monitoring",
      "App performance optimization",
    ],
    icon: Settings,
    iconBg: "bg-lime-500",
    hover: "hover:bg-lime-200",
  },
];

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const handleLearnMore = (service) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedService(null);
  };

  const handleModalBackdropClick = (e) => {
    if (e.target === e.currentTarget) closeModal();
  };

  return (
    <>
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="min-h-screen">
          <div className="  md:py-16 text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Services
              </span>
            </h1>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <div className="grid lg:grid-cols-3 gap-8">
              {servicesInfo.map((service, index) => {
                const Icon = service.icon;

                return (
                  <div
                    key={index}
                    className={`bg-white ${service.hover} rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
                  >
                    <div
                      className={`${service.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}
                    >
                      <Icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold  text-gray-900 mb-4">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <p className="text-gray-700 mb-8 leading-relaxed">
                      {service.details}
                    </p>
                    <button
                      onClick={() => handleLearnMore(service)}
                      className="flex items-center space-x-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors group"
                    >
                      <span>Learn More</span>
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {modalOpen && selectedService && (
          <div
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={handleModalBackdropClick}
          >
            <div
              className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200 flex justify-between items-start">
                <div className="flex items-center space-x-4">
                  <div
                    className={`${selectedService.iconBg} p-3 rounded-xl flex items-center justify-center`}
                  >
                    <selectedService.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h2 className=" text-base md:text-2xl font-semibold text-gray-900">
                      {selectedService.title}
                    </h2>
                    <p className=" hidden md:block text-gray-600 mt-1">
                      {selectedService.details}
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  className="  p-1 md:p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={24} className="text-gray-500" />
                </button>
              </div>
              <div className="  p-6">
                <div className=" grid md:grid-cols-2 gap-6 mb-6">
                  <div className="hidden md:block" >
                    <h3 className="text-lg font-semibold text-teal-600 mb-3">
                      Timeline
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-2xl font-bold text-gray-900">
                        {selectedService.timeline}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-teal-600 mb-3">
                      Technologies
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedService.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className=" hidden md:block mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    What's Included
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedService.includes.slice(0, 6).map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start space-x-3"
                      >
                        <CheckCircle
                          className="text-green-400 flex-shrink-0 mt-0.5"
                          size={18}
                        />
                        <span className="text-gray-700 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Delievered Projects
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {selectedService.projects.map((project, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 p-4 rounded-lg border-l-4 border-teal-500"
                      >
                        <span className="text-gray-800 font-medium text-sm">
                          {project}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
}



