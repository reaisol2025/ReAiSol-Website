"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BarChart3, Heart, TrendingUp, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Retail Analytics Platform",
    description:
      "Advanced analytics platform for retail chains providing real-time insights, inventory optimization, and customer behavior analysis.",
    icon: BarChart3,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    tags: [
      { text: "Machine Learning", bg: "bg-blue-100", color: "text-blue-700" },
      { text: "40% increase in sales", bg: "bg-green-100", color: "text-green-700" },
    ],
  },
  {
    title: "Healthcare AI Assistant",
    description:
      "AI-powered healthcare assistant that helps medical professionals with diagnosis support and patient management.",
    icon: Heart,
    iconBg: "bg-pink-100",
    iconColor: "text-pink-500",
    tags: [
      { text: "Natural Language Processing", bg: "bg-pink-100", color: "text-pink-700" },
      { text: "95% accuracy rate", bg: "bg-green-100", color: "text-green-700" },
    ],
  },
  {
    title: "Financial Forecasting System",
    description:
      "Predictive analytics system for financial institutions providing market forecasting and risk assessment capabilities.",
    icon: TrendingUp,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    tags: [
      { text: "Time Series Analysis", bg: "bg-teal-100", color: "text-teal-700" },
      { text: "60% faster predictions", bg: "bg-green-100", color: "text-green-700" },
    ],
  },
];

const OurWork = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="bg-white min-h-screen py-32 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className=" text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Our{" "}  <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent  ">
    Work
  </span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
              Explore our successful AI implementations across various industries and see how
              we've helped businesses transform with interactive 3D cards.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project, index) => {
              const ref = useRef(null);
              const inView = useInView(ref, { once: false, amount: 0.3 });

              return (
                <motion.div
                  ref={ref}
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
                  className="bg-white rounded-2xl border border-gray-100 p-6  hover:shadow-xl shadow-lg transition-shadow duration-300"
                >
                  <div className="mb-6">
                    <div
                      className={`${project.iconBg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}
                    >
                      <project.icon className={`w-6 h-6 ${project.iconColor}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{project.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className={`${tag.bg} ${tag.color} text-xs font-medium px-3 py-1 rounded-full`}
                      >
                        {tag.text}
                      </span>
                    ))}
                  </div>

                  <button className="w-full bg-gray-900 text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center gap-2">
                    <span>View Project</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default OurWork;

