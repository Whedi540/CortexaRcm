"use client";
import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, Menu, X } from "lucide-react";
import Image from "next/image";
import Logo from '../assets/logo-2.png'
export default function Navbar() {
    const [open, setOpen] = useState(false);
    return (
        <header className="w-full">
            {/* Top Bar */}
            <div className="bg-[#3a5a85] text-white text-sm">
                <div className="max-w-7xl mx-auto flex justify-end gap-6 px-4 py-2">
                    <span className="flex items-center gap-2">
                        <Phone size={14} /> 347-541-4310
                    </span>
                    <span className="flex items-center gap-2">
                        <Mail size={14} /> info@cortexamed.com
                    </span>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <Image src={Logo} alt="CortexaMed" className="w-18" />
                    </div>

                    {/* Desktop Menu */}
                    <ul className="hidden md:flex items-center gap-8 text-gray-700 font-light">
                        <li>
                            <Link href="/" className="hover:text-[#FF724C]">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/aboutus" className="hover:text-[#FF724C]">
                                About Us
                            </Link>
                        </li>

                        <li>
                            <Link href="/services" className="hover:text-[#FF724C]">
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link href="/chooseus" className="hover:text-[#FF724C]">
                                Why Choose Us
                            </Link>
                        </li>

                        <li>
                            <Link href="/contactus" className="hover:text-[#FF724C]">
                                Contact Us
                            </Link>
                        </li>
                    </ul>
                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <button className="bg-[#FF724C] text-white px-6 py-2 rounded-lg hover:bg-[#e6633f] transition">
                            Get Started
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <X size={26} /> : <Menu size={26} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {open && (
                    <div className="md:hidden bg-white border-t">
                        <ul className="flex flex-col text-center gap-4 py-6 text-gray-700">
                            <li>
                                <Link href="/" onClick={() => setOpen(false)}>
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/aboutus" onClick={() => setOpen(false)}>
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" onClick={() => setOpen(false)}>
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/chooseus" onClick={() => setOpen(false)}>
                                    Why Choose Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/contactus" onClick={() => setOpen(false)}>
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <button className="mt-4 bg-[#FF724C] text-white px-6 py-2 rounded-lg">
                                    Get Started
                                </button>
                            </li>
                        </ul>
                    </div>
                )}
            </nav>
        </header>
    );
}

