'use client';

import Marquee from 'react-fast-marquee';
import { UserCircle } from 'lucide-react';
import { motion,useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Sonu Yadav',
    role: 'Co-founder, Recuby, Gurgaon',
    feedback:
      'Reaisol delivered a visually stunning and highly functional website for our HR firm, Recuby, with exceptional professionalism. We highly recommend Reaisol for their dedication and skill in web development.',
      src:'/profile.png'
  },
  {
    name: 'SSS Matrimony',
    role: 'Vizag',
    feedback:
      'Reaisol was a game-changer for our matrimony business. The team delivered a beautiful, highly intuitive, and feature-rich app.',
      src:'/man.png'
  },
  {
    name: 'Ashwini KS',
    role: 'Owner, Kalyani Traders, Bangalore',
    feedback:
      'The software they created not only provided a seamless shopping experience for our customers but also significantly boosted our sales and market presence.',
    src:'/woman.png'  
  },
];


export default function Testimonials() {
    const ref=useRef()
const isInView = useInView(ref, { once: false ,amount:0.3});
  return (
    <motion.section 
    ref={ref}
           initial={{ opacity: 0, y: 40 }}
           animate={isInView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.1, ease: "easeInOut",delay:0.3}}
    className="py-20 bg-gray-50 relative">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 leading-tight">
          What Our <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
    Clients Say
  </span>
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
          Don’t just take our word for it — here’s what our happy clients say about working with ReAiSol.
        </p>

        {/* Fade edges */}
        <div className="relative py-10 ">
          {/* Left fade */}
          <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-gray-50 via-gray-50 to-transparent z-10 pointer-events-none" />
          {/* Right fade */}
          <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-gray-50 via-gray-50 to-transparent z-10 pointer-events-none" />

          {/* Marquee Scrolling Testimonials */}
          <Marquee
            speed={60}
            gradient={false}
            pauseOnHover={true}
            className="overflow-hidden"
          >
           {testimonials.map((t, index) => (
  <div
    key={index}
    className="flex flex-col justify-between w-[300px] md:w-[360px] h-[320px] mb-10 bg-white shadow-md hover:shadow-xl transition-shadow duration-300 rounded-2xl p-10 mx-3"
  >
    <p className="text-gray-900 text-base leading-relaxed ">
      “{t.feedback}”
    </p>
    <div className="flex items-center justify-end gap-3">
      <div className="text-right">
        <p className="font-normal text-gray-500">{t.name}</p>
        <p className="text-sm text-gray-500">{t.role}</p>
      </div>
      <Image
        src={t.src}
        width={40}
        height={40}
        className="w-10 h-10 rounded-full object-cover"
        alt={t.name}
      />
    </div>
  </div>
))}

          </Marquee>
        </div>
      </div>
    </motion.section>
  );
}




