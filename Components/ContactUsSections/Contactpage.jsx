'use client'
import React from 'react';
import { Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const Contactpage = () => {
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
    };

    const containerVariants = {
        hidden: {},
        show: { transition: { staggerChildren: 0.15 } }
    };

    return (
        <div className="font-sans text-slate-800">

            {/* Hero Section */}
            <motion.section
                className="bg-[#3a5a85] min-h-[60vh] px-6 flex items-center justify-center text-center text-white"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={containerVariants}
            >
                <motion.div variants={fadeInUp}>
                    <h1 className="text-5xl md:text-6xl font-light mb-6">Contact Us</h1>
                    <p className="text-xl opacity-90">
                        Ready to streamline your medical billing? Get in touch with our team today.
                    </p>
                </motion.div>
            </motion.section>

            {/* Main Content Section */}
            <motion.section
                className="max-w-6xl mx-auto py-16 px-4 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
            >
                {/* Left Column: Contact Info */}
                <motion.div variants={fadeInUp} className="space-y-10">
                    <div>
                        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
                        <p className="text-slate-600 leading-relaxed">
                            We'd love to hear from you. Whether you have questions about our services
                            or want to request a consultation, our team is here to help.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {[
                            { icon: <Phone size={24} />, title: "Phone", desc: "347-541-4310", info: "Monday - Friday, 9:00 AM - 6:00 PM EST" },
                            { icon: <Mail size={24} />, title: "Email", desc: "info@cortexamed.com", info: "We'll respond within 24 hours" },
                            { icon: <Clock size={24} />, title: "Business Hours", desc: "Mon-Fri: 9 AM - 6 PM EST", info: "Sat-Sun: Closed" }
                        ].map((item, i) => (
                            <motion.div key={i} variants={fadeInUp} className="flex items-start gap-4">
                                <div className="bg-blue-50 p-3 rounded-lg text-[#4A6FA5]">
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold">{item.title}</h3>
                                    <p className="text-slate-600">{item.desc}</p>
                                    <p className="text-sm text-slate-400">{item.info}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Call to Action Box */}
                    <motion.div variants={fadeInUp} className="bg-slate-50 p-8 rounded-xl border border-slate-100">
                        <h3 className="text-xl font-bold mb-2">Need Immediate Assistance?</h3>
                        <p className="text-slate-600 mb-4">
                            Our team is available to answer your questions and discuss how we can help optimize your medical billing.
                        </p>
                        <a href="tel:3475414310" className="flex items-center gap-2 text-[#4A6FA5] font-semibold hover:underline">
                            <Phone size={18} /> Call us now: 347-541-4310
                        </a>
                    </motion.div>
                </motion.div>

                {/* Right Column: Request Form */}
                <motion.div variants={fadeInUp} className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
                    <h2 className="text-2xl font-bold mb-6">Request a Consultation</h2>
                    <form className="space-y-4">
                        {[
                            { label: "Full Name *", type: "text", placeholder: "Dr. John Smith" },
                            { label: "Email Address *", type: "email", placeholder: "john.smith@example.com" },
                            { label: "Phone Number *", type: "tel", placeholder: "(555) 123-4567" },
                            { label: "Practice/Organization Name", type: "text", placeholder: "ABC Medical Group" },
                            { label: "Specialty (if applicable)", type: "text", placeholder: "e.g., Family Medicine, Cardiology" }
                        ].map((field, i) => (
                            <div key={i}>
                                <label className="block text-sm font-semibold mb-1">{field.label}</label>
                                <input type={field.type} placeholder={field.placeholder} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                            </div>
                        ))}
                        <div>
                            <label className="block text-sm font-semibold mb-1">How can we help you? *</label>
                            <textarea rows="4" placeholder="Tell us about your practice and billing needs..." className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20"></textarea>
                        </div>

                        <motion.button
                            variants={fadeInUp}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="w-full bg-[#FF724C] hover:bg-[#e6633f] text-white font-light py-4 rounded-lg transition-all shadow-lg shadow-orange-200"
                        >
                            Submit Request
                        </motion.button>
                        <p className="text-[10px] text-slate-400 text-center mt-4">
                            By submitting this form, you agree to be contacted by CortexaMed regarding our services.
                        </p>
                    </form>
                </motion.div>
            </motion.section>

            {/* Footer Partnership Section */}
            <motion.section
                className="bg-[#3a5a85] min-h-[60vh] px-4 sm:px-6 md:px-12 flex items-center justify-center text-center text-white"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeInUp}
            >
                <motion.div variants={fadeInUp}>
                    <h2 className="text-5xl md:text-6xl font-light mb-4">
                        Let's Build a Partnership
                    </h2>
                    <p className="max-w-2xl mx-auto text-lg opacity-90 mb-8">
                        We're committed to understanding your unique needs and providing solutions that help your practice succeed.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center justify-center gap-2 bg-[#FF724C] px-8 py-3 rounded-lg font-light hover:bg-[#e6633f] transition-all">
                            <Phone size={18} /> 347-541-4310
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center justify-center gap-2 border border-white px-8 py-3 rounded-lg font-light hover:bg-white hover:text-[#4A6FA5] transition-all">
                            <Mail size={18} /> info@cortexamed.com
                        </motion.button>
                    </div>
                </motion.div>
            </motion.section>
        </div>
    );
};

export default Contactpage;
