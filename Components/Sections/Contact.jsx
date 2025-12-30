import React from "react";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { Phone, Mail, CheckCircle2 } from "lucide-react";

const Contact = () => {
  return (
    <section className="bg-[#3a5a85] py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-10 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left Side Content */}
        <div className="space-y-8 sm:space-y-10 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light leading-tight tracking-tight">
            Ready to Transform <br className="hidden sm:block" /> Your Medical Billing?
          </h2>

          <p className="text-base sm:text-lg md:text-xl opacity-90 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Join hundreds of healthcare providers who trust CortexaMed to optimize
            their revenue cycle and maximize reimbursements.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 sm:gap-5">
            <button className="bg-[#ff6b4a] hover:bg-[#e06540] px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-light text-lg sm:text-xl flex items-center justify-center gap-3 transition-all group">
              Get Started Today
              <HiOutlineArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>

            <button className="border-2 border-white/40 hover:bg-white/10 px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-light text-lg sm:text-xl transition-all">
              View All Services
            </button>
          </div>

          {/* Features */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 pt-4 text-sm sm:text-base">
            {["Free Consultation", "No Setup Fees", "Quick Start"].map((item) => (
              <div key={item} className="flex items-center gap-2 font-light">
                <CheckCircle2 className="text-[#ff6b4a] w-5 h-5 sm:w-6 sm:h-6" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Right Side Card */}
        <div className="bg-white/5 p-6 sm:p-8 md:p-10 rounded-[30px] sm:rounded-[40px] lg:rounded-[50px] border border-white/10 backdrop-blur-md space-y-6">
          <h3 className="text-xl sm:text-2xl font-light tracking-tight text-center lg:text-left">
            Quick Contact
          </h3>

          {/* Phone */}
          <div className="bg-white/10 hover:bg-white/15 transition-colors p-5 sm:p-6 rounded-[25px] sm:rounded-[35px] flex items-center gap-5 border border-white/10">
            <div className="bg-[#ff6b4a] p-4 sm:p-5 rounded-2xl shadow-lg">
              <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <p className="text-xs sm:text-sm opacity-70 uppercase tracking-wider">
                Call Us Now
              </p>
              <p className="text-lg sm:text-xl md:text-2xl font-light">
                347-541-4310
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="bg-white/10 hover:bg-white/15 transition-colors p-5 sm:p-6 rounded-[25px] sm:rounded-[35px] flex items-center gap-5 border border-white/10">
            <div className="bg-[#ff6b4a] p-4 sm:p-5 rounded-2xl shadow-lg">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <p className="text-xs sm:text-sm opacity-70 uppercase tracking-wider">
                Email Us
              </p>
              <p className="text-lg sm:text-xl md:text-2xl font-light break-all lowercase">
                info@cortexamed.com
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
