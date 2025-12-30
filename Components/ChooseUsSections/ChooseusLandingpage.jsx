'use client'
import React from 'react';
import Image from 'next/image';
import Tech from '../../assets/Tech.png';
import Handshake from '../../assets/Handshake.jpg';
import { CheckCircle2, Target, TrendingUp, HeartHandshake, Zap, Users, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const ChooseusLandingpage = () => {
  const chooseUsCards = [
    { title: "Provider-Focused Approach", icon: <Target />, desc: "We understand healthcare providers' unique challenges and tailor our services to support your specific needs and practice goals." },
    { title: "Revenue Optimization", icon: <TrendingUp />, desc: "Advanced analytics and proactive denial management strategies that consistently improve collection rates and reduce days in AR." },
    { title: "Dedicated Support", icon: <HeartHandshake />, desc: "Your dedicated account manager provides personalized service, quick response times, and ongoing consultation to ensure success." },
    { title: "Accuracy and Compliance", icon: <Shield />, desc: "We understand healthcare providers' unique challenges and tailor our services to support your specific needs and practice goals." },
    { title: "Experienced Team", icon: <Users />, desc: "Decades of combined experience in medical billing across multiple specialties, giving us deep knowledge of payer requirements and best practices." },
    { title: "Transparent Processes", icon: <Zap />, desc: "Real-time reporting, clear communication, and full visibility into your billing operations. You always know the status of your revenue cycle." }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } }
  };

  return (
    <div className="bg-white font-sans">

      {/* 1. Hero Section */}
      <motion.section 
        className="bg-[#3a5a85] min-h-[60vh] px-6 flex items-center justify-center text-center text-white"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.div variants={fadeInUp}>
          <h2 className="text-5xl md:text-6xl font-light mb-10">Why Choose CortexaMed</h2>
          <p className="text-xl opacity-90">Partner with a medical billing company that combines expertise, technology, and personalized service.</p>
        </motion.div>
      </motion.section>

      {/* 2. Peach Cards */}
      <motion.section 
        className="py-20 px-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {chooseUsCards.map((c, i) => (
            <motion.div 
              key={i} 
              variants={fadeInUp}
              className="bg-[#FEE3D8] rounded-3xl p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white/20 flex flex-col transform transition-transform duration-500 hover:scale-105 hover:shadow-lg"
            >
              <div className="bg-[#FF7A59] w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-orange-200">
                {React.cloneElement(c.icon, { size: 28 })}
              </div>
              <h3 className="text-2xl font-bold mb-6 text-slate-900 leading-tight">{c.title}</h3>
              <p className="text-slate-600 leading-relaxed text-lg">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 3. Results Section */}
      <motion.section 
        className="bg-[#4a72a6] min-h-[60vh] py-24 text-center text-white"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.div variants={fadeInUp}>
          <h2 className="text-5xl md:text-6xl font-light mb-6">Results That Speak for Themselves</h2>
          <p className="text-xl opacity-80 mb-16">Our commitment to excellence delivers measurable outcomes.</p>
        </motion.div>
        <motion.div variants={containerVariants} className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-4">
          {[
            { val: "99%+", label: "Claims Accuracy Rate" },
            { val: "45%", label: "Faster Payment Processing" },
            { val: "24/7", label: "System Monitoring" },
            { val: "100%", label: "HIPAA Compliance" }
          ].map(stat => (
            <motion.div key={stat.label} variants={fadeInUp}>
              <div className="text-4xl md:text-4xl font-light mb-3">{stat.val}</div>
              <div className="text-sm opacity-80 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* 4. Technology & Partnership */}
      <motion.section 
        className="py-24 px-4 bg-white"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto space-y-32">

          {/* Row 1 */}
          <motion.div variants={containerVariants} className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeInUp}>
              <h2 className="text-5xl font-light mb-8 leading-tight">Advanced Technology Meets Human Expertise</h2>
              <p className="text-slate-600 text-lg mb-10 leading-relaxed">We leverage cutting-edge billing software and automation while maintaining the human oversight essential for complex medical billing scenarios.</p>
              <ul className="space-y-4">
                {["Automated claim scrubbing", "Real-time eligibility verification", "Integrated denial management system", "Secure HIPAA-compliant handling"].map(point => (
                  <li key={point} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle2 className="text-orange-500 w-5 h-5" /> {point}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp} className="rounded-[40px] overflow-hidden shadow-2xl">
              <Image src={Tech} alt="Tech" className="w-full object-cover" />
            </motion.div>
          </motion.div>

          {/* Row 2 */}
          <motion.div variants={containerVariants} className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeInUp} className="order-2 md:order-1 rounded-[40px] overflow-hidden shadow-2xl">
              <Image src={Handshake} alt="Handshake" className="w-full object-cover" />
            </motion.div>
            <motion.div variants={fadeInUp} className="order-1 md:order-2">
              <h2 className="text-5xl font-light mb-8 leading-tight">Partnership You Can Count On</h2>
              <p className="text-slate-600 text-lg mb-10 leading-relaxed">We're not just a vendor – we're an extension of your team, invested in your success and committed to helping your practice thrive.</p>
              <ul className="space-y-4">
                {["Transparent pricing", "Regular performance reviews", "Scalable solutions", "Ongoing training"].map(point => (
                  <li key={point} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle2 className="text-orange-500 w-5 h-5" /> {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* 5. Final CTA */}
      <motion.section 
        className="bg-[#3a5a85] min-h-[60vh] py-24 text-center text-white px-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <h2 className="text-5xl md:text-6xl font-light mb-8">Experience the CortexaMed Difference</h2>
        <p className="text-xl opacity-90 mb-10">Join the growing number of healthcare providers who trust CortexaMed with their medical billing needs.</p>
        <motion.button 
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.95 }}
          className="bg-[#ff7a59] hover:bg-orange-600 text-white px-12 py-5 rounded-2xl text-xl font-light transition-all shadow-xl"
        >
          Request Consultation
        </motion.button>
      </motion.section>

    </div>
  );
};

export default ChooseusLandingpage;
