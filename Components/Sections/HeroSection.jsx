'use client'
import React from "react";
import Image from "next/image";
import { Phone, Mail, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import doctors from "../../assets/doctors.png";

const HeroSection = () => {
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
    };

    const fadeInScale = {
        hidden: { opacity: 0, scale: 0.95 },
        show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' } }
    };

    return (
        <section className="min-h-screen bg-[#3a5a85] flex items-center px-4 sm:px-6 md:px-10 lg:px-14 py-14">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                {/* LEFT CONTENT */}
                <motion.div 
                    className="text-white space-y-6 sm:space-y-8 text-center lg:text-left"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={{
                        show: { transition: { staggerChildren: 0.15 } }
                    }}
                >
                    {/* Badge */}
                    <motion.div variants={fadeInUp} className="inline-flex items-center justify-center lg:justify-start bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 text-xs sm:text-sm mx-auto lg:mx-0">
                        <span className="mr-2">🏥</span>
                        Trusted by Healthcare Providers Nationwide
                    </motion.div>

                    {/* Heading */}
                    <motion.h1 variants={fadeInUp} className="font-light leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                        Professional <br className="hidden sm:block" />
                        Medical Billing <br className="hidden sm:block" />
                        Services You <br className="hidden sm:block" />
                        Can Trust
                    </motion.h1>

                    {/* Description */}
                    <motion.p variants={fadeInUp} className="text-sm sm:text-base md:text-lg lg:text-xl text-blue-50/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                        Streamline your revenue cycle with accurate, compliant, and
                        provider-focused billing solutions that maximize your reimbursements.
                    </motion.p>

                    {/* Buttons */}
                    <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            className="w-fit mx-auto sm:mx-0 bg-[#FF6b4a] hover:bg-[#ff6b45] transition-colors text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl flex items-center justify-center font-medium text-base sm:text-lg"
                        >
                            Request a Consultation
                            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                        </motion.button>
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            className="w-fit mx-auto sm:mx-0 border-2 border-white/30 hover:bg-white/10 transition-colors text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-base sm:text-lg"
                        >
                            Explore Services
                        </motion.button>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 sm:gap-6 pt-6 text-blue-50/80 text-sm sm:text-base">
                        <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                            <span>347-541-4310</span>
                        </div>
                        <div className="flex items-center gap-2 break-all">
                            <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                            <span>info@cortexrcm.com</span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* RIGHT IMAGE */}
                <motion.div 
                    variants={fadeInScale}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                    className="relative flex justify-center lg:justify-end"
                >
                    <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg aspect-[4/5] rounded-[30px] sm:rounded-[40px] lg:rounded-[60px] overflow-hidden shadow-2xl">
                        <Image
                            src={doctors}
                            alt="Medical Team"
                            className="w-full h-full object-cover"
                            priority
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
