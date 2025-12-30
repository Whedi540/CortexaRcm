'use client'
import React from 'react';
import { 
  DollarSign, BarChart3, FileText, AlertCircle, 
  ShieldCheck, ClipboardCheck, MessageSquare,
  CheckCircle2, PhoneCall, PieChart
} from 'lucide-react';
import { motion } from 'framer-motion';

const ServicesLandingPage = () => {
  const services = [
    { title: "Medical Billing Services", desc: "Accurate claim submission and payer-ready billing workflows.", icon: <DollarSign />, badges: ["99% accuracy rate", "Faster reimbursements", "24-48hr turnaround"] },
    { title: "Revenue Cycle Management (RCM)", desc: "End-to-end oversight of billing performance and cash flow.", icon: <BarChart3 />, badges: ["45% faster payments", "Reduced AR days", "Increased revenue"] },
    { title: "Coding Review", desc: "Quality checks to support correct coding and clean claims.", icon: <FileText />, badges: ["Hassle-free process", "Expert guidance", "Timely renewals"] },
    { title: "Denial Management", desc: "Systematic follow-up and resolution of denied claims.", icon: <AlertCircle />, badges: ["90% denial reduction", "Better cash flow", "Quick resolutions"] },
    { title: "Accounts Receivable Follow-Up", desc: "Focused payer follow-ups to reduce outstanding balances.", icon: <ShieldCheck />, badges: ["100% compliant", "Audit ready", "Peace of mind"] },
    { title: "Eligibility & Benefits Verification", desc: "Pre-service coverage validation to prevent avoidable issues.", icon: <ClipboardCheck />, badges: ["Time savings", "24/7 support", "Personalized service"] },
    { title: "Monthly Reporting", desc: "Clear financial summaries and billing performance insights.", icon: <PieChart />, badges: ["Hassle-free process", "Expert guidance", "Timely renewals"] },
    { title: "Client Support", desc: "Dedicated assistance with timely communication and updates.", icon: <MessageSquare />, badges: ["90% denial reduction", "Better cash flow", "Quick resolutions"] }
  ];

  // Framer Motion Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } }
  };

  return (
    <div className="font-sans">

      {/* 1. Header Section */}
      <motion.section 
        className="bg-[#3a5a85] py-24 px-6 text-center text-white"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        <motion.div variants={fadeInUp}>
          <span className="bg-white/10 border border-white/20 px-6 py-2 rounded-full text-sm mb-8 inline-block">
            Complete Medical Billing Solutions
          </span>
        </motion.div>
        <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl font-light mb-8">Our Services</motion.h1>
        <motion.p variants={fadeInUp} className="text-xl opacity-90 mb-12 max-w-2xl mx-auto leading-relaxed">
          Comprehensive medical billing and revenue cycle management solutions tailored to your practice needs.
        </motion.p>
        <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-4">
          {["HIPAA Compliant", "99% Accuracy", "24/7 Support"].map((item) => (
            <div key={item} className="flex items-center gap-2 bg-white/10 px-5 py-3 rounded-2xl border border-white/10">
              <CheckCircle2 className="w-5 h-5" /> <span>{item}</span>
            </div>
          ))}
        </motion.div>
      </motion.section>

      {/* 2. Services Grid */}
      <motion.section 
        className="bg-[#fcd5ce] py-20 px-6"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="bg-[#d8e2dc] text-[#4a4e69] px-4 py-1 rounded-full text-xs font-light tracking-wider">
              Core Services
            </span>
            <h2 className="text-4xl md:text-5xl font-medium text-[#1d1e33] mt-6 mb-4">
              Comprehensive Billing Services
            </h2>
            <p className="text-lg text-[#4a4e69] max-w-2xl mx-auto leading-relaxed">
              From claims processing to compliance management, we handle every aspect of your medical billing needs.
            </p>
          </motion.div>

          <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {services.map((service, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeInUp}
                className="bg-white rounded-[40px] p-6 md:p-10 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
                  <div className="bg-[#4a72a6] p-4 rounded-2xl text-white w-fit">
                    {React.cloneElement(service.icon, { className: "w-6 h-6" })}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {service.badges.map(badge => (
                      <span key={badge} className="bg-[#ffe5d9] text-[#ff6b4a] px-3 py-2 rounded-full text-[11px] font-medium">
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-2xl font-medium text-[#1d1e33] mb-4">{service.title}</h3>
                <p className="text-[#4a4e69] leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* 3. CTA Section */}
      <motion.section 
        className="bg-[#3a5a85] py-24 px-6 text-white"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeInUp}>
            <h2 className="text-5xl md:text-6xl font-light leading-tight mb-8">
              Ready to Optimize Your Revenue Cycle?
            </h2>
            <p className="text-lg opacity-90 mb-10 max-w-md">
              Let's discuss how our comprehensive services can be tailored to meet your practice's unique needs and goals.
            </p>
            <div className="flex flex-wrap gap-6">
              <button className="bg-[#ff7a59] hover:bg-[#ff6a45] px-10 py-5 rounded-2xl font-light text-lg transition-colors">
                Schedule Consultation
              </button>
              <div className="flex items-center gap-4 border-2 border-white/30 px-10 py-5 rounded-2xl">
                <PhoneCall className="w-6 h-6" />
                <div>
                  <p className="text-xs opacity-70">Call:</p>
                  <p className="font-light text-lg">347-541-4310</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="bg-white/10 backdrop-blur-md border border-white/20 p-10 md:p-14 rounded-[40px]">
            <h3 className="text-2xl font-light mb-8">Why Choose CortexaMed Services?</h3>
            <ul className="space-y-6">
              {[
                "Transparent, performance-based pricing",
                "Quick implementation (2-4 weeks)",
                "Dedicated account manager",
                "Comprehensive training included"
              ].map((point) => (
                <li key={point} className="flex items-start gap-4 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-[#ff7a59] flex-shrink-0 mt-1" />
                  <span className="opacity-90">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default ServicesLandingPage;
