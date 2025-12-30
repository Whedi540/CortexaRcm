'use client'
import Image from "next/image";
import { motion } from "framer-motion";
import Doctor_img from "../../assets/Doctor-img.png";
import Hospital from "../../assets/Hospital.png";

const specialties = [
  "Family Medicine", "Cardiology", "Orthopedics", "Pediatrics",
  "Dermatology", "Surgery", "Radiology", "Psychiatry",
  "Urgent Care", "Internal Med", "Physical Therapy", "Neurology"
];

/* Animations */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const stagger = {
  show: {
    transition: { staggerChildren: 0.08 }
  }
};

const SpecialtyExpertise = () => (
  <section className="py-16 sm:py-20 bg-white px-4 sm:px-6">
    <div className="max-w-7xl mx-auto text-center">

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-[#f0f4f8] text-[#4a6b8c] px-4 sm:px-6 py-1 rounded-full text-xs sm:text-sm inline-block mb-5 sm:mb-6"
      >
        Specialty Expertise
      </motion.div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl md:text-5xl font-light text-[#1a2b48] mb-4 sm:mb-6"
      >
        We Understand Your Specialty
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto mb-12 sm:mb-16"
      >
        Deep expertise across multiple medical specialties ensures accurate coding and maximum reimbursement.
      </motion.p>

      {/* SPECIALTIES GRID */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 mb-12 sm:mb-16"
      >
        {specialties.map((item, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            whileHover={{ scale: 1.05 }}
            className="bg-[#fde2db] py-4 sm:py-6 px-3 sm:px-4 rounded-xl sm:rounded-2xl font-light text-sm sm:text-base text-[#1a2b48] hover:bg-[#f9c7bc] transition-colors cursor-pointer flex items-center justify-center text-center"
          >
            {item}
          </motion.div>
        ))}
      </motion.div>

      {/* IMAGES */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
      >
        {[Doctor_img, Hospital].map((img, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            whileHover={{ scale: 1.02 }}
            className="h-[240px] sm:h-[300px] md:h-[400px] rounded-[25px] sm:rounded-[40px] overflow-hidden shadow-lg"
          >
            <Image
              src={img}
              alt={i === 0 ? "Doctor" : "Hospital"}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </motion.div>

    </div>
  </section>
);

export default SpecialtyExpertise;
