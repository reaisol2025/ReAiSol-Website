import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram,Brain, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900  text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Company Info - Left Column */}
          <div className="lg:col-span-1 pr-4">
            <div className="flex items-center mb-5">
              
              <h3 className="text-xl font-bold">
            <span className='font-extrabold' >ReAiSol</span></h3>
            </div>
            <p className="text-gray-300 text-sm leading-6 mb-6 pr-2">
              Empowering businesses through innovative AI solutions that drive growth, efficiency, and competitive advantage in the digital age.
            </p>
            <div className="flex space-x-2">
              <a href="#" className="w-8 h-8 bg-slate-800 rounded-md flex items-center justify-center hover:bg-slate-700 transition-colors duration-200">
                <Linkedin className="w-4 h-4 text-gray-300" />
              </a>
              <a href="#" className="w-8 h-8 bg-slate-800 rounded-md flex items-center justify-center hover:bg-slate-700 transition-colors duration-200">
                <Twitter className="w-4 h-4 text-gray-300" />
              </a>
              <a href="https://www.youtube.com/@Curiouskalyan" className="w-8 h-8 bg-slate-800 rounded-md flex items-center justify-center hover:bg-slate-700 transition-colors duration-200">
                <Youtube className="w-4 h-4 text-gray-300" />
              </a>
              <a href="https://www.instagram.com/reaisol?igsh=d3hoNWJrdGd4MHp2" className="w-8 h-8 bg-slate-800 rounded-md flex items-center justify-center hover:bg-slate-700 transition-colors duration-200">
                <Instagram className="w-4 h-4 text-gray-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-semibold mb-5 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="/service" className="text-gray-300 text-sm hover:text-white transition-colors duration-200 block">
                  Services
                </a>
              </li>
              <li>
                <a href="/portfolio" className="text-gray-300 text-sm hover:text-white transition-colors duration-200 block">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-300 text-sm hover:text-white transition-colors duration-200 block">
                  About Us
                </a>
              </li>
              
              <li>
                <a href="/contact" className="text-gray-300 text-sm hover:text-white transition-colors duration-200 block">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-base font-semibold mb-5 text-white">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="w-4 h-4 mt-1 mr-3 flex-shrink-0">
                  <MapPin className="w-4 h-4 text-blue-500" />
                </div>
                <div className="text-gray-300 text-sm">
                  <p>Building-6, Sumukha Layout,<br />
                     Electronic City Phase-2, Bengaluru,<br />
                      Karnataka, 560015.</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 mr-3 flex-shrink-0">
                  <Mail className="w-4 h-4 text-blue-500" />
                </div>
                <a href="#" className="text-gray-300 text-sm hover:text-white transition-colors duration-200">
                  hello.reaisol@gmail.com
                </a>
              </div>
             
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-base font-semibold mb-5 text-white">Subscribe to Our Newsletter</h4>
            <p className="text-gray-300 text-sm leading-5 mb-4">
              Stay updated with the latest in AI technology and business solutions.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-l-md focus:outline-none focus:border-blue-500 text-gray-900 text-sm placeholder-gray-500"
              />
              <button className="px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-r-md transition-colors duration-200 flex items-center justify-center">
                <Mail className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 mt-10 pt-6">
          <p className="text-gray-400 text-xs text-center ">
            © 2023 ReAiSol. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;