"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Calendar, ExternalLink } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';



const Contact = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    description: ''
  });
  const[loading,setLoading]=useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };


// Add this at the top in your component

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.contactName.trim()) {
    toast.error('Please enter your name');
    return;
  }

  if (!formData.phone.trim()) {
    toast.error('Please enter your phone number');
    return;
  }

  setLoading(true);
  toast.loading('Sending...', { id: 'contact-toast' });

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (response.ok) {
      toast.success('Consultation request sent!', { id: 'contact-toast' });
      setFormData({
        companyName: '',
        contactName: '',
        email: '',
        phone: '',
        service: '',
        budget: '',
        description: '',
      });
    } else {
      toast.error(data.error || 'Something went wrong!', { id: 'contact-toast' });
    }
  } catch (error) {
    toast.error('Network error. Try again later.', { id: 'contact-toast' });
  } finally {
    setLoading(false);
  }
};


  const handleEmailClick = () => {
    window.open('mailto:hello.realsolut@gmail.com', '_blank');
  };

  const handlePhoneClick = () => {
    window.open('https://topmate.io/curiouskalyan/1663460', '_blank');
  };

  const handleScheduleCall = () => {
    window.open('https://topmate.io/curiouskalyan/1663460', '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="min-h-screen"
    >
      <Toaster position="top-right" reverseOrder={false} />
      <div className="container mx-auto px-4 py-8">
      
        <div className="m-5 h-32 bg-blue-700 flex justify-start mx-auto w-[90%] mb-8 items-center max-w-6xl rounded-md shadow-2xl">
          <h1 className="text-start pl-5 font-extrabold text-white text-3xl md:text-4xl">Request Consultation</h1>
        </div>

        
         
         <form action="" onSubmit={handleSubmit} className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8" >
           <div className="lg:col-span-2">
            <div className="bg-white shadow-xl rounded-2xl p-8 space-y-6 hover:shadow-2xl transition-shadow duration-300">
              <h2 className="text-2xl font-bold text-center text-gray-800">Request a Consultation</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-medium text-gray-700">Company Name</label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 p-3 rounded-lg transition-all hover:border-black focus:outline-none"
                    placeholder="Your Company Name"
                  />
                </div>
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Contact Person Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 p-3 rounded-lg transition-all hover:border-black focus:outline-none"
                    placeholder="Your Full Name"
                  />
                </div>
                <div>
                  <label className="block mb-2 font-medium text-gray-700">Email Address<span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 p-3 rounded-lg transition-all hover:border-black focus:outline-none"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 p-3 rounded-lg transition-all hover:border-black focus:outline-none"
                    placeholder="+91 9876543210"
                  />
                </div>
                <div>
                  <label className="block mb-2 font-medium text-gray-700">Service Interested In</label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 p-3 rounded-lg transition-all bg-white cursor-pointer hover:border-black focus:outline-none"
                  >
                    <option value=""  >Select a service</option>
                    <option value="web-development">Web Development</option>
                    <option value="app-development">App Development</option>
                    <option value="ai-automations">AI Automations</option>
                    <option value="consulting">Business Consulting</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-2 font-medium text-gray-700">Budget Range</label>
                  <select 
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 p-3 rounded-lg transition-all bg-white appearance-none cursor-pointer hover:border-black focus:outline-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                      backgroundPosition: 'right 0.5rem center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '1.5em 1.5em',
                      paddingRight: '2.5rem'
                    }}
                  >
                    <option value="">Select budget range</option>
                    <option value="10k-50k">₹10k - ₹50k</option>
                    <option value="50k-1l">₹50k - ₹1L</option>
                    <option value="1l-2l">₹1L - ₹2L</option>
                    <option value="2l-5l">₹2L - ₹5L</option>
                    <option value="5l+">₹5L+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-2 font-medium text-gray-700">Project Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 p-3 rounded-lg transition-all hover:border-blue-300 focus:outline-none"
                  rows={4}
                  placeholder="Describe your project, challenges, and goals..."
                ></textarea>
              </div>

              <div className="text-center">
                   <button
        type="submit"
        className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 hover:shadow-md transition-all font-medium"
        disabled={loading}
      >
        {loading ?     <svg
      className="animate-spin h-5 w-5 text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      ></path>
    </svg>: 'Request Consultation →'}
      </button>
              </div>
            </div>
          </div>
           <div className="lg:col-span-1 space-y-6">
           
            <div className="bg-white shadow-xl rounded-2xl p-6 hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Information</h3>
              <p className="text-gray-600 mb-6">We're here to help and answer any question you might have. We look forward to hearing from you.</p>
              
              <div className="space-y-4">
                <div 
                  onClick={handleEmailClick}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                  <div className="bg-gray-100 p-2 rounded-lg group-hover:bg-gray-200 transition-colors">
                    <Mail className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Email Us</p>
                    <p className="text-sm text-blue-600">hello.reaisol@gmail.com</p>
                    <p className="text-xs text-gray-500">Send us an email anytime</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div 
                  onClick={handlePhoneClick}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                  <div className="bg-gray-100 p-2 rounded-lg group-hover:bg-gray-200 transition-colors">
                    <Phone className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Call Us</p>
                    <p className="text-sm text-gray-500"></p>
                    <p className="text-xs text-gray-500">Anytime Available</p>
                  </div>
                  <Phone size={50} className="w-4 h-4  ml-auto opacity-100 group-hover:opacity-90 text-blue-600 transition-opacity hover:scale-110 " />
                </div>
              </div>
            </div>

            {/* Schedule Call Card */}
            <div className="bg-white shadow-xl rounded-2xl p-6 hover:shadow-2xl transition-shadow duration-300">
              <div className="text-center mb-4">
                <Calendar className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-gray-800">Ready to get started?</h4>
                <p className="text-sm text-gray-600 mt-2">Schedule a free consultation with our AI experts today.</p>
              </div>
              
              <button
                onClick={handleScheduleCall}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 hover:shadow-md transition-all font-medium flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Call</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
         </form>


         
         
        
      </div>
    </motion.div>
  );
};

export default Contact;
