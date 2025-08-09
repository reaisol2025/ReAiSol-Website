"use client";
import React from 'react'
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useTypewriter,Cursor } from 'react-simple-typewriter';
const Hero = () => {
  const [text]=useTypewriter({
    words:['Add  Intelligence With AI','Build Future Ready Websites ','Launch Digital Solutions Fast',],
    loop:{}
  })
  const router = useRouter()
  return (
      <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
      <div className="text-center px-4 mt-25  max-w-4xl mx-auto">
        
        
       <div className=" text-xl  sm:text-2xl md:text-6xl font-bold mb-6  " >
         <h1 >
          {text}<Cursor cursorColor='black'/>
         
        </h1>
         
       </div>
        
        <p className="text-gray-600 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Cutting-edge AI solutions for automation, analytics, and business transformation that drive innovation and growth.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button onClick={()=>router.push('/service')} className="px-8 py-3 w-[200px] rounded-full text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover:shadow-lg">
            Explore Services
          </button>
          <button  onClick={()=>router.push('/contact')} className="px-8 py-3 w-[200px]   rounded-full text-gray-700 font-semibold border-2 border-gray-300 hover:border-blue-500 hover:text-blue-500 transition-all duration-300">
            Contact Us
          </button>
        </div>
      </div>
    </div>
        </motion.div>
    
    
  );
}

export default Hero;
