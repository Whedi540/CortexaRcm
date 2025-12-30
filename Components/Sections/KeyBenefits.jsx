'use client'
import React from "react";
import { motion } from "framer-motion";

const benefits = [
  {
    label: "+20%",
    title: "Increased Collections",
    desc: "Improve your collection rate by up to 45% with our proven strategies.",
    color: "bg-[#00d656]",
  },
  {
    label: "-50%",
    title: "Reduced Denials",
    desc: "Lower denial rates by 90% through accurate coding and scrubbing.",
    color: "bg-[#3b82f6]",
  },
  {
    label: "+20hrs",
    title: "More Time",
    desc: "Free up valuable time to focus on patient care and practice growth.",
    color: "bg-[#ed21a0]",
  },
];

/* Animations */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  show: {
    transition: { staggerChildren: 0.2 },
  },
};

const KeyBenefits = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white px-4 sm:px-6 text-center overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div
            variants={fadeUp}
            className="inline-block bg-[#fde2db] text-[#ff7650] px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-light mb-6 shadow-sm"
          >
            Key Benefits
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl font-light text-[#1a2b48] mb-6 sm:mb-10 tracking-tight"
          >
            What You'll Achieve With Us
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-gray-500 text-base sm:text-lg md:text-xl max-w-4xl mx-auto mb-14 sm:mb-20 leading-relaxed"
          >
            Partner with CortexaMed and experience measurable improvements across
            your practice.
          </motion.p>
        </motion.div>

        {/* BENEFITS GRID */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10"
        >
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-[#fde2db] p-8 sm:p-10 lg:p-14 rounded-3xl sm:rounded-[40px] lg:rounded-[50px] text-left flex flex-col items-start shadow-sm hover:shadow-xl"
            >
              {/* Badge */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className={`${b.color} text-white px-4 py-3 rounded-xl sm:rounded-2xl font-bold text-xl sm:text-2xl mb-8 sm:mb-10 shadow-lg`}
              >
                {b.label}
              </motion.div>

              {/* Text */}
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1a2b48] mb-3 sm:mb-4 leading-tight">
                {b.title}
              </h3>

              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed font-medium opacity-90">
                {b.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default KeyBenefits;
