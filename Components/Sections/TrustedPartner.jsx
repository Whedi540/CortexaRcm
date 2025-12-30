'use client'
import { CheckCircle2 } from "lucide-react";
import { HiOutlineArrowRight } from "react-icons/hi";
import Image from "next/image";
import { motion } from "framer-motion";
import Team_discussion from "../../assets/team-discussion.png";

/* Animations */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const TrustedPartner = () => (
  <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">

      {/* LEFT CONTENT */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={stagger}
        className="space-y-6 sm:space-y-8 text-center lg:text-left"
      >
        {/* Badge */}
        <motion.div
          variants={fadeUp}
          className="bg-[#f0f4f8] text-[#4a6b8c] px-4 sm:px-6 py-1 rounded-full text-xs sm:text-sm inline-block mx-auto lg:mx-0"
        >
          Trusted Partnership
        </motion.div>

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          className="text-3xl sm:text-4xl md:text-5xl font-light text-[#1a2b48] leading-tight"
        >
          Your Trusted Partner <br className="hidden sm:block" />
          in Medical Billing
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={fadeUp}
          className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0"
        >
          We understand that managing medical billing can be complex and
          time-consuming. That's why we're here to simplify the process and help
          you maximize revenue while maintaining compliance.
        </motion.p>

        {/* FEATURES */}
        <motion.div
          variants={stagger}
          className="space-y-4"
        >
          {[
            { t: "Expert Team", d: "Certified billing specialists with decades of experience" },
            { t: "Transparent Reporting", d: "Real-time access to all billing data and metrics" },
            { t: "Personal Service", d: "Dedicated account manager for your practice" },
            { t: "Proven Results", d: "Consistent improvement in collection rates" },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.02 }}
              className="bg-[#fde2db] p-4 sm:p-6 rounded-2xl sm:rounded-3xl flex items-start gap-3 sm:gap-4 text-left"
            >
              <CheckCircle2 className="text-[#ff7650] w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-[#1a2b48] text-lg sm:text-xl">
                  {item.t}
                </h4>
                <p className="text-gray-500 text-sm sm:text-base">
                  {item.d}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* LINK */}
        <motion.a
          variants={fadeUp}
          href="#"
          className="inline-flex items-center justify-center lg:justify-start gap-2 text-[#4a6b8c] font-light hover:underline pt-2"
        >
          Learn More About Us <HiOutlineArrowRight />
        </motion.a>
      </motion.div>

      {/* RIGHT IMAGE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative flex items-center justify-center"
      >
        <div className="rounded-[30px] sm:rounded-[40px] lg:rounded-[60px] overflow-hidden h-[260px] sm:h-[360px] md:h-[420px] lg:h-[500px] shadow-2xl w-full">
          <Image
            src={Team_discussion}
            alt="Team discussion"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </motion.div>

    </div>
  </section>
);

export default TrustedPartner;
