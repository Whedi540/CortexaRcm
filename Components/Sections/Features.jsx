'use client'
import React from "react";
import {
  HiShieldCheck,
  HiOutlineLightningBolt,
  HiOutlineThumbUp,
  HiHeart,
  HiChartBar,
  HiCurrencyDollar,
} from "react-icons/hi";
import { motion } from "framer-motion";
const features = [
  {
    title: "HIPAA Compliant",
    desc: "Full compliance with healthcare regulations and data security standards.",
    icon: <HiShieldCheck className="text-2xl sm:text-3xl text-white" />,
    color: "bg-blue-600",
  },
  {
    title: "Fast Turnaround",
    desc: "Quick claim submission and payment posting for improved cash flow.",
    icon: <HiOutlineLightningBolt className="text-2xl sm:text-3xl text-white" />,
    color: "bg-orange-600",
  },
  {
    title: "99%+ Accuracy",
    desc: "Industry-leading accuracy rates minimize denials and rejections.",
    icon: <HiOutlineThumbUp className="text-2xl sm:text-3xl text-white" />,
    color: "bg-green-600",
  },
  {
    title: "Dedicated Support",
    desc: "Personal account manager for consistent, reliable communication.",
    icon: <HiHeart className="text-2xl sm:text-3xl text-white" />,
    color: "bg-purple-600",
  },
  {
    title: "Real-Time Analytics",
    desc: "Comprehensive dashboards and reports for complete visibility.",
    icon: <HiChartBar className="text-2xl sm:text-3xl text-white" />,
    color: "bg-pink-600",
  },
  {
    title: "Maximize Revenue",
    desc: "Strategic optimization to increase reimbursements and reduce AR days.",
    icon: <HiCurrencyDollar className="text-2xl sm:text-3xl text-white" />,
    color: "bg-yellow-600",
  },
];
/* Animation Variants */
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};
const card = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};
const Features = () => {
  return (
    <section className="bg-[#fde2db] py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-block bg-[#f9c7bc] text-[#4a6fa5] px-5 sm:px-6 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-6"
        >
          Why Healthcare Providers Trust Us
        </motion.div>
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-3xl sm:text-4xl md:text-5xl  text-[#1a2b48] mb-4"
        >
          Your Success Is Our Priority
        </motion.h2>
        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          We deliver measurable results that transform your billing operations and boost your bottom line.
        </motion.p>
        {/* Features Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-left"
        >
          {features.map((item, index) => (
            <motion.div
              key={index}
              variants={card}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white p-6 sm:p-8 md:p-10 rounded-[25px] sm:rounded-[35px] shadow-sm hover:shadow-lg transition-shadow"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 120 }}
                className={`${item.color} w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-6 sm:mb-8`}
              >
                {item.icon}
              </motion.div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1a2b48] mb-3 sm:mb-4">
                {item.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-base sm:text-lg">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
