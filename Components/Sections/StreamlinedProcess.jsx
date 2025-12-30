'use client'
import React from "react";
import { Calendar, Zap, FileText, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

/* Steps Data */
const steps = [
  {
    id: "01",
    title: "Consultation",
    desc: "We assess your practice needs and create a customized billing strategy.",
    icon: <Calendar className="w-7 h-7" />,
  },
  {
    id: "02",
    title: "Integration",
    desc: "Seamless setup with your existing practice management systems.",
    icon: <Zap className="w-7 h-7" />,
  },
  {
    id: "03",
    title: "Processing",
    desc: "Expert claim submission, payment posting, and AR management.",
    icon: <FileText className="w-7 h-7" />,
  },
  {
    id: "04",
    title: "Optimization",
    desc: "Continuous monitoring and improvement of your revenue cycle.",
    icon: <BarChart3 className="w-7 h-7" />,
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
    transition: { staggerChildren: 0.15 },
  },
};

const StreamlinedProcess = () => {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">

        {/* HEADER */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div
            variants={fadeUp}
            className="bg-[#f0f4f8] text-[#4a6b8c] px-4 sm:px-6 py-1.5 rounded-full text-xs sm:text-sm inline-block mb-5 font-medium"
          >
            How It Works
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl font-light text-[#1a2b48] mb-6 tracking-tight"
          >
            Our Streamlined Process
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-gray-500 mb-14 sm:mb-20 max-w-3xl mx-auto text-base sm:text-lg lg:text-xl leading-relaxed"
          >
            From initial consultation to ongoing optimization, we make medical
            billing simple and effective.
          </motion.p>
        </motion.div>

        {/* PROCESS GRID */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
          className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-[42px] left-0 w-full h-[1px] bg-gray-200 z-0" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-[#fde2db] p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[25px] text-left relative z-10 flex flex-col min-h-[360px] sm:min-h-[420px] shadow-sm"
            >
              {/* ICON */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="bg-[#3a5a85] text-white w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-[24px] flex items-center justify-center mb-8 sm:mb-10 shadow-lg"
              >
                {step.icon}
              </motion.div>

              {/* STEP NUMBER */}
              <div className="text-[#ff7650] text-[48px] sm:text-[60px] font-light leading-none mb-4 sm:mb-6 opacity-80">
                {step.id}
              </div>

              {/* CONTENT */}
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1a2b48] mb-3 sm:mb-5 tracking-tight">
                {step.title}
              </h3>

              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed font-medium">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StreamlinedProcess;
