'use client'
import Image from "next/image";
import { FileText, DollarSign, ShieldCheck, Target } from "lucide-react";
import { motion } from "framer-motion";
import Baby_care from "../../assets/baby-care.png";
import Data from "../../assets/data.jpg";
import Doctor_stethoscope from "../../assets/doctor-stethoscope.png";
const services = [
  {
    title: "Claims Management",
    desc: "Expert handling of claim submission, tracking, and follow-up.",
    tag: "Accuracy",
    icon: <FileText className="w-5 h-5 sm:w-6 sm:h-6" />,
  },
  {
    title: "Revenue Cycle",
    desc: "End-to-end RCM services to optimize your financial performance.",
    tag: "Faster",
    icon: <DollarSign className="w-5 h-5 sm:w-6 sm:h-6" />,
  },
  {
    title: "Compliance",
    desc: "Stay current with regulations and avoid costly penalties.",
    tag: "Compliant",
    icon: <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />,
  },
  {
    title: "Denial Management",
    desc: "Proactive strategies to reduce denials and maximize revenue.",
    tag: "Reduction",
    icon: <Target className="w-5 h-5 sm:w-6 sm:h-6" />,
  },
];
const bottomImages = [
  {
    title: "Patient Care Focus",
    text: "Let us handle billing while you focus on patients",
    img: Baby_care,
  },
  {
    title: "Data-Driven Insights",
    text: "Advanced analytics for better decisions",
    img: Data,
  },
  {
    title: "Quality Healthcare",
    text: "Supporting excellence in medical care",
    img: Doctor_stethoscope,
  },
];
/* Animations */
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};
const CoreServices = () => {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-block bg-[#f0f4f8] text-[#4a6b8c] px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-6"
        >
          Our Core Services
        </motion.div>
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-3xl sm:text-4xl md:text-5xl font-light text-[#1a2b48] mb-4"
        >
          Comprehensive Medical Billing Solutions
        </motion.h2>
        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-gray-500 text-base sm:text-lg max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          From claims processing to revenue optimization, we handle every aspect
          of your medical billing.
        </motion.p>
        {/* TOP SERVICES */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14 sm:mb-20"
        >
          {services.map((s, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="bg-[#fde2db] p-6 sm:p-8 md:p-10 rounded-[25px] sm:rounded-[40px] flex flex-col items-start text-left h-full shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="bg-[#3a5a85] text-white p-3 sm:p-4 rounded-2xl mb-6 sm:mb-8">
                {s.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1a2b48] mb-3 sm:mb-4">
                {s.title}
              </h3>
              <p className="text-gray-600 mb-8 flex-grow text-sm sm:text-base">
                {s.desc}
              </p>
              <button className="bg-[#3a5a85] hover:bg-[#4a6b8c] text-white w-full py-2.5 rounded-2xl text-sm font-medium transition-colors">
                {s.tag}
              </button>
            </motion.div>
          ))}
        </motion.div>
        {/* BOTTOM IMAGE CARDS */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {bottomImages.map((b, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.03 }}
              className="relative rounded-[30px] sm:rounded-[40px] overflow-hidden h-[260px] sm:h-[300px] md:h-[350px] group shadow-xl"
            >
              <Image
                src={b.img}
                alt={b.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-8 md:p-10 text-left text-white">
                <h4 className="font-bold text-xl sm:text-2xl mb-2">
                  {b.title}
                </h4>
                <p className="text-sm opacity-90 leading-relaxed">
                  {b.text}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
export default CoreServices;
