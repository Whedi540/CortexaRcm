'use client'
import React from 'react';
import { Check } from 'lucide-react';
import Image from "next/image";
import { motion } from "framer-motion"; // Framer Motion import
import ExpertTeamImage from '../../assets/ExpertTeam.jpg';

const ExpertTeamSection = () => {
  const expertiseList = [
    "Certified Professional Coders (CPC)",
    "HIPAA Compliance Specialists",
    "Revenue Cycle Management Experts",
    "Dedicated Account Managers"
  ];

  // Framer Motion Variants
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const imageVariants = {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const contentVariants = {
    hidden: { opacity: 0, x: 50 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 bg-white">
      <motion.div 
        className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >

        {/* Left Side: Image */}
        <motion.div 
          className="w-full lg:w-1/2"
          variants={imageVariants}
          whileHover={{ scale: 1.05, transition: { duration: 0.5 } }}
        >
          <div className="relative rounded-[2rem] overflow-hidden shadow-xl">
            <Image 
              src={ExpertTeamImage}
              alt="Team building" 
              className="w-full h-auto object-cover"
            />
          </div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div className="w-full lg:w-1/2 space-y-6" variants={contentVariants}>
          <div>
            <span className="inline-block px-4 py-1 rounded-full bg-red-50 text-[#F28B82] text-sm font-light mb-4">
              Expert Team
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#1E293B] leading-tight">
              Meet Our Expert <br /> Team
            </h2>
          </div>

          <motion.p 
            className="text-gray-500 text-base sm:text-lg leading-relaxed"
            variants={itemVariants}
          >
            Our team consists of certified billing specialists, medical coders, and 
            revenue cycle experts with decades of combined experience across 
            multiple healthcare specialties.
          </motion.p>

          <motion.ul 
            className="space-y-5 pt-2"
            variants={containerVariants}
          >
            {expertiseList.map((item, index) => (
              <motion.li 
                key={index} 
                className="flex items-center space-x-4"
                variants={itemVariants}
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FDE2E1] flex items-center justify-center border border-[#F9BCB8]">
                  <Check className="w-4 h-4 text-[#C55A51] stroke-[3px]" />
                </div>
                <span className="text-gray-600 font-medium text-base sm:text-lg">
                  {item}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default ExpertTeamSection;
