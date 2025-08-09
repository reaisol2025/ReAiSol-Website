'use client';
import React, { useRef } from 'react';
import { Rocket, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion,useInView } from 'framer-motion';

const Banner = () => {
  
  const router=useRouter()
  const ref=useRef()
const isInView = useInView(ref, { once: true });


  const handleGetStarted = () => {
    router.push('/contact');
  };

  return (
   <motion.div
           ref={ref}
           initial={{ opacity: 0, y: 40 }}
           animate={isInView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.7, ease: "easeOut" }} className="max-w-4xl mx-auto px-6 py-12">
      {/* Main Banner Content */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 shadow-lg">
        <div className="flex flex-col items-start justify-center gap-6">
          {/* Header Section */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg transform hover:scale-110 transition-transform duration-200">
              <Rocket className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800">Get Started</h2>
          </div>
          
          {/* Description */}
          <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
            Kickstart your project with expert guidance and powerful tools. 
            Ready to transform your ideas into reality?
          </p>
          
          {/* CTA Button */}
          <button
            onClick={handleGetStarted}
            className="group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg active:scale-95"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Banner;
