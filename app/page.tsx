import { HiOutlineArrowRight } from "react-icons/hi2";
import { FiPhone, FiMail } from "react-icons/fi";
import Image from 'next/image';
import DoctorImage from '../assets/doctors.png'; 
import Navbar from "../Components/Navbar";
import HeroSection from "../Components/Sections/HeroSection";
import Features from "../Components/Sections/Features";
import CoreServices from "../Components/Sections/CoreServices";
import SpecialtyExpertise from "../Components/Sections/SpecialtyExpertise";
import TrustedPartner from "../Components/Sections/TrustedPartner";
import StreamlinedProcess from "../Components/Sections/StreamlinedProcess";
import KeyBenefits from "../Components/Sections/KeyBenefits";
import Testimonials from "../Components/Sections/Testimonials";
import Contact from "../Components/Sections/Contact";
import Footer from "../Components/Sections/Footer";
export default function Home() {
  return (
    <>
    <Navbar/>
    <HeroSection/>
    <Features/>
    <CoreServices/>
    <SpecialtyExpertise/>
    <TrustedPartner/>
    <StreamlinedProcess/>
    <KeyBenefits/>
    <Testimonials/>
    <Contact/>
    <Footer/>
    </>
  );
}
