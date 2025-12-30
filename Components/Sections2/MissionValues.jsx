'use client'
import React from 'react';
import { Target, Users, ShieldCheck } from 'lucide-react';
import Image from "next/image";
import { motion } from "framer-motion";
import office_meeting from '../../assets/office-meeting.jpg';

const MissionValues = () => {
  const values = [
    {
      title: "Our Mission",
      description: "To empower healthcare providers with seamless, accurate, and compliant revenue cycle Management solutions.",
      icon: <Target className="w-6 h-6 text-white" />,
      color: "bg-[#FF6B4A]"
    },
    {
      title: "Vision",
      description: "To be the preferred partner for healthcare practices seeking financial efficiency and compliance.",
      icon: <Users className="w-6 h-6 text-white" />,
      color: "bg-[#FF6B4A]"
    },
    {
      title: "Excellence",
      description: "We maintain the highest standards of accuracy, compliance, and professional service.",
      icon: <ShieldCheck className="w-6 h-6 text-white" />,
      color: "bg-[#FF6B4A]"
    }
  ];

  // Framer Motion Variants
  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const headingVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto text-center">
        {/* Top Badge */}
        <motion.div 
          className="inline-block mb-4"
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <span className="bg-[#E2E8F0] text-[#64748B] text-xs sm:text-sm font-medium px-4 sm:px-5 py-2 rounded-full">
            Our Foundation
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-light text-[#1a2b3c] mb-4 sm:mb-6"
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          Our Mission & Values
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="text-gray-600 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-12"
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          We exist to empower healthcare providers with efficient, accurate, and 
          compliant billing solutions.
        </motion.p>

        {/* Banner Image */}
        <motion.div 
          className="relative w-full aspect-[21/9] rounded-[30px] sm:rounded-[40px] overflow-hidden mb-12 shadow-lg transform transition-transform duration-500 hover:scale-105"
          variants={imageVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <Image
            src={office_meeting}
            alt="Team Meeting"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {values.map((item, index) => (
            <motion.div
              key={index}
              className="bg-[#FDE2D9] p-8 sm:p-10 rounded-[30px] sm:rounded-[40px] text-left flex flex-col items-start space-y-4 sm:space-y-6 shadow-md border border-white/20 transform transition-transform duration-500 hover:-translate-y-2 hover:shadow-xl"
              variants={itemVariants}
            >
              {/* Icon */}
              <div className={`${item.color} p-3 sm:p-4 rounded-2xl shadow-lg shadow-orange-200`}>
                {item.icon}
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h3 className="text-xl sm:text-2xl font-bold text-[#1a2b3c]">{item.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default MissionValues;
