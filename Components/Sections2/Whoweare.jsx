'use client'
import React from 'react';
import Image from "next/image";
import { motion } from "framer-motion";
import stethoscopeImage from "../../assets/stethoscope.png";

const WhoWeAre = () => {
  // Variants for Framer Motion
  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.2 } }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const imageVariant = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="bg-white py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12">
      <motion.div 
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >

        {/* Left Content Side */}
        <motion.div className="space-y-6">
          {/* Badge */}
          <motion.div variants={fadeInUp} className="inline-block">
            <span className="bg-blue-50 text-[#4A6D95] text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 rounded-full border border-blue-100">
              Our Story
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2 
            variants={fadeInUp}
            className="text-[#1a2b3c] text-3xl sm:text-4xl md:text-5xl font-light"
          >
            Who We Are
          </motion.h2>

          {/* Paragraphs */}
          <motion.div variants={fadeInUp} className="space-y-4 sm:space-y-5 text-gray-600 leading-relaxed text-base sm:text-lg md:text-lg">
            <p>
              Cortexa RCM is a dedicated revenue cycle management partner for
              healthcare providers seeking reliable, compliant, and results-driven
              medical billing solutions.
            </p>
            <p>
              Our team of experienced billing professionals brings in-depth knowledge
              of medical coding, payer guidelines, and regulatory compliance. We work
              diligently to ensure each claim is submitted correctly, followed up
              consistently, and reimbursed in a timely manner—minimizing denials
              and reducing administrative burden for our clients.
            </p>
            <p>
              We are committed to transparency, accuracy, and exceptional client
              service in every aspect of our work. Through clear communication,
              detailed monthly reporting, and ongoing support, we provide full
              visibility into financial performance.
            </p>
          </motion.div>
        </motion.div>

        {/* Right Image Side */}
        <motion.div 
          className="relative flex justify-center lg:justify-end"
          variants={imageVariant}
        >
          {/* Background Decorative Shape */}
          <div className="absolute -bottom-4 -right-4 w-full h-full bg-blue-50 rounded-[40px] -z-10"></div>

          {/* Main Image */}
          <motion.div
            className="rounded-[40px] overflow-hidden shadow-xl border border-gray-100 transform transition-transform duration-500 hover:scale-105"
            whileHover={{ scale: 1.05 }}
          >
            <Image
              src={stethoscopeImage}
              alt="Medical Professional Tools"
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default WhoWeAre;
