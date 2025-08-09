"use client";

import React from "react";
import { motion } from "framer-motion";

const FeatureCard = ({ icon, title, description, bg,hover }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  >
    <div
      className={`group p-6 rounded-xl shadow-lg border border-gray-100 bg-white    cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1  ${hover}`}
    >
      <div className="flex items-center gap-4 mb-3">
        <div className={`p-2 rounded-md text-white group-hover:scale-105 transition-all duration-200 ease-in-out ${bg}`}>{icon}</div>
        <h3 className="text-lg font-semibold text-gray-800 ">
          {title}
        </h3>
      </div>
      <p className="text-gray-600 h-24 ">{description}</p>
    </div>
  </motion.div>
);

export default FeatureCard;
