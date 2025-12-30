'use client'
import { motion } from "framer-motion";
const testimonials = [
  {
    name: "Ariel Shapiro LICSW",
    role: "Healthcare Provider",
    text: "CortexaMed transformed our billing operations. Revenue increased 25% in the first six months. Best decision we made."
  },
  {
    name: "Dr. Ammar Hassan Ali",
    role: "Healthcare Provider",
    text: "Their expertise and transparency helped us reduce denials and improve cash flow dramatically."
  }
];

/* Animations */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const stagger = {
  show: { transition: { staggerChildren: 0.25 } }
};

const Testimonials = () => (
  <section className="bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 text-center overflow-hidden">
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
          className="bg-[#f0f4f8] text-[#4a6b8c] px-4 sm:px-6 py-1.5 rounded-full text-xs sm:text-sm inline-block mb-6"
        >
          Client Success Stories
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="text-3xl sm:text-4xl md:text-5xl font-light text-[#1a2b48] mb-14 sm:mb-20"
        >
          What Our Clients Say
        </motion.h2>
      </motion.div>

      {/* TESTIMONIALS GRID */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={stagger}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10"
      >
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            whileHover={{ y: -10 }}
            transition={{ type: "spring", stiffness: 180 }}
            className="bg-[#fde2db] p-8 sm:p-10 lg:p-12 rounded-3xl sm:rounded-[40px] lg:rounded-[50px] text-left shadow-sm hover:shadow-xl"
          >
            {/* Stars */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-[#ff7650] text-xl sm:text-2xl mb-6 flex gap-1"
            >
              ★★★★★
            </motion.div>

            {/* Text */}
            <p className="text-gray-600 italic text-base sm:text-lg lg:text-xl mb-8 sm:mb-10 leading-relaxed">
              "{t.text}"
            </p>

            {/* Author */}
            <h4 className="font-bold text-[#1a2b48] text-lg sm:text-xl lg:text-2xl">
              {t.name}
            </h4>
            <p className="text-gray-500 text-sm sm:text-base">
              {t.role}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Testimonials;
