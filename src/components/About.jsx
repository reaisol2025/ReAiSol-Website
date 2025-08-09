// components/About.jsx or pages/about.jsx

"use client";

import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { Brain, Users, Zap, BadgeCheck } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const router = useRouter();

  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center px-6 py-32 gap-16 bg-white md:flex-row md:items-start">
      {/* Left Section */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {opacity: 0, y: 40 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-3xl flex flex-col items-start gap-6"
      >
        <h1 className="text-4xl font-bold">
          About <span className="text-indigo-600">ReAiSol</span>
        </h1>
        <div className="space-y-5 max-w-md text-gray-600  font-[10px] md:font-[30px] text-lg">
          <p>
            ReAiSol is a leading AI solutions provider dedicated to transforming businesses
            through innovative technology. We combine cutting-edge artificial intelligence
            with deep industry expertise to deliver solutions that drive real business value.
          </p>
          <p>
            Our team of AI specialists, data scientists, and industry consultants work
            together to understand your unique challenges and develop customized solutions
            that enhance efficiency, improve decision-making, and create competitive advantages.
          </p>
        </div>
        <button
          onClick={() => router.push("/portfolio")}
          className="  bg-gradient-to-r from-blue-500 to-purple-500 text-white font-[10px] md:text-lg px-4 py-2   md:px-8 md:py-3 rounded-full shadow-lg hover:scale-105 transition-all duration-300 hover:from-purple-500 hover:to-blue-500"
        >
          Learn More About Us
        </button>
      </motion.div>

      {/* Right Section: Feature Cards */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl w-full"
      >
        <FeatureCard
          icon={<Brain size={32} />}
          title="Strategic Focus"
          description="We understand your unique challenges and develop AI solutions that deliver results."
          bg="bg-blue-500"
          hover="hover:bg-blue-200"
        />
        <FeatureCard
          icon={<Users size={32} />}
          title="Expert Team"
          description="Our team combines AI specialists, data scientists, and consultants with deep expertise."
          bg="bg-purple-500"
          hover="hover:bg-purple-200"
        />
        <FeatureCard
          icon={<Zap size={32} />}
          title="Innovation Driven"
          description="We use cutting-edge tech to create solutions that drive advantage."
          bg="bg-orange-500"
          hover="hover:bg-orange-200"
        />
        <FeatureCard
          icon={<BadgeCheck size={32} />}
          title="Proven Results"
          description="Track record of successful implementations across industries."
          bg="bg-green-500"
          hover="hover:bg-green-200"
        />
      </motion.div>
    </div>
  );
};

export default About;



