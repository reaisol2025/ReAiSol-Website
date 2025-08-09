"use client";
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/service' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Contact', path: '/contact' },
];

const Header = () => {
  const [menu, setMenu] = useState(false);
  const router = useRouter();

  return (
    <div className='relative'>
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-50 w-full">
        <div className="w-[80%] mx-auto p-5 mt-5 rounded-full bg-white/80 backdrop-blur-md shadow-lg">
          <div className='flex justify-between h-full items-center px-5'>

            {/* Logo */}
            <motion.div
              className='text-blue-800 text-xl md:text-2xl font-medium font-sans cursor-pointer'
              whileHover={{ scale: 1.1 }}
              transition={{ type: 'spring', ease: 'easeInOut' }}
              onClick={()=>router.push('/')}
            >
              ReAiSol
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden md:flex gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className="px-3 py-1 rounded-full transition-all duration-300 ease-in-out hover:bg-blue-100 hover:text-blue-600 hover:scale-105"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Get Started */}
            <div className='hidden md:flex'>
              <button
                className="px-10 py-5 text-base rounded-full text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover:shadow-lg"
                onClick={() => router.push('/contact')}
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className='block md:hidden' onClick={() => setMenu(true)}>
              <p className='text-blue-500 cursor-pointer'>
                <Menu size={30} />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 20, opacity: 0 }}
            transition={{ ease: 'easeInOut', duration: 0.3 }}
            className='fixed inset-0 z-50'
          >
            <div
              className='absolute top-0 left-0 w-full min-h-screen bg-white/90'
              onClick={() => setMenu(false)}
            ></div>

            <div className='absolute top-0 right-0 w-full min-h-screen p-5'>
              <div className='flex justify-end'>
                <p className='text-blue-500 cursor-pointer' onClick={() => setMenu(false)}>
                  <X size={30} />
                </p>
              </div>

              {/* Mobile Nav Links */}
              <div className='flex flex-col gap-5 mt-10'>
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.path}
                    onClick={() => setMenu(false)}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.3,ease:[0.25, 0.1, 0.25, 1] }}
                    className='px-3 py-1 text-lg font-medium hover:text-blue-400 transition-all rounded-sm'
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Header;
