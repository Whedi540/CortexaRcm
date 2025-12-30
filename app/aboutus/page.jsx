'use client'
import React from 'react'
import { motion } from "framer-motion";
import Navbar from '../../Components/Navbar'
import WhoWeAre from '../../Components/Sections2/Whoweare'
import MissionValues from '../../Components/Sections2/MissionValues'
import ExpertTeamSection from '../../Components/Sections2/ExpertTeamSection'
import WhyWeExist from '../../Components/Sections2/WhyWeExist'
import Footer from '../../Components/Sections/Footer'
const Aboutus = () => {
   const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };
  return (
    <>
      <Navbar />
     <section className="bg-[#3a5a85] py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-10 flex flex-col items-center text-center">
      <motion.div 
        className="max-w-4xl mx-auto space-y-6"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          show: { transition: { staggerChildren: 0.2 } }
        }}
      >
        {/* Top Badge / Small Button */}
        <motion.div variants={fadeInUp} className="inline-block">
          <span className="bg-white/10 backdrop-blur-md border border-white/20 text-blue-50 text-xs sm:text-sm md:text-base py-1.5 sm:py-2 px-4 sm:px-6 md:px-8 rounded-full">
            Learn About Us
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h2 variants={fadeInUp} className="text-white text-5xl md:text-6xl font-light mb-8">
          About CortexaMed
        </motion.h2>

        {/* Description Text */}
        <motion.p variants={fadeInUp} className="text-blue-50/80 text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed max-w-2xl mx-auto">
          We're dedicated to providing healthcare providers with reliable, accurate,
          and compliant medical billing services that drive success.
        </motion.p>
      </motion.div>
    </section>
      <WhoWeAre />
      <MissionValues />
      <ExpertTeamSection />
      <WhyWeExist />
      <Footer />
    </>
  )
}

export default Aboutus