import { Phone, Mail } from "lucide-react";
import Logo from '../../assets/logo-2.png';
import Image from "next/image";

const Footer = () => (
  <footer className="bg-[#0c1421] py-16 sm:py-20 px-4 sm:px-6 md:px-20 text-white/60">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 border-b border-white/10 pb-12 sm:pb-16">

      {/* Logo & Description */}
      <div className="space-y-6 text-center md:text-left">
        <div className="flex justify-center md:justify-start items-center gap-3 text-white">
          <div className="w-16 h-16 relative"> {/* Logo slightly bigger */}
            <Image
              src={Logo}
              alt="Cortexa Logo"
              className="object-contain"
              priority
            />
          </div>
          <span className="sr-only">CortexaMed</span>
        </div>
        <p className="text-base sm:text-lg leading-relaxed max-w-xs mx-auto md:mx-0">
          Professional medical billing services focused on accuracy, compliance, and provider satisfaction.
        </p>
      </div>

      {/* Quick Links */}
      <div className="space-y-6 text-center md:text-left">
        <h4 className="text-white text-lg sm:text-xl font-light">Quick Links</h4>
        <ul className="space-y-3 sm:space-y-4 text-base sm:text-lg font-medium">
          <li className="hover:text-white cursor-pointer transition-colors">Home</li>
          <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
          <li className="hover:text-white cursor-pointer transition-colors">Services</li>
          <li className="hover:text-white cursor-pointer transition-colors">Why Choose Us</li>
        </ul>
      </div>

      {/* Contact Info */}
      <div className="space-y-6 text-center md:text-left">
        <h4 className="text-white text-lg sm:text-xl font-light">Contact Us</h4>
        <div className="space-y-4 sm:space-y-6 text-base sm:text-lg">
          <div className="flex justify-center md:justify-start items-center gap-3 hover:text-white transition-colors cursor-pointer">
            <Phone size={20} className="text-[#ff7650]" /> 347-541-4310
          </div>
          <div className="flex justify-center md:justify-start items-center gap-3 hover:text-white transition-colors cursor-pointer">
            <Mail size={20} className="text-[#ff7650]" /> info@cortexamed.com
          </div>
        </div>
      </div>
    </div>

    {/* Footer Bottom */}
    <div className="text-center pt-8 sm:pt-10 text-sm sm:text-base font-light opacity-40 uppercase tracking-widest">
      © 2025 CortexaMed. All rights reserved.
    </div>
  </footer>
);

export default Footer;
