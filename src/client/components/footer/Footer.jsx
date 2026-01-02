import React from 'react';
import { motion } from 'framer-motion';
import {
  Mail, Phone, MapPin, Facebook, Twitter, Instagram,
  Linkedin, ArrowRight, ShieldCheck, GraduationCap
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-white pt-20 pb-10 overflow-hidden relative">
      {/* Decorative Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 rounded-full blur-[120px] -z-0" />

      <div className="container-xl px-6 relative z-10">

        {/* 1. Top Section: Newsletter & Brand */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white p-2 rounded-xl shadow-sm">
                <img
                  src="/logo.png"
                  alt="UP Paramedical Council India"
                  className="h-15 sm:h-18 w-auto object-contain"
                />
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Empowering the next generation of healthcare professionals with
              government-recognized certifications and industry-leading clinical training.
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="text-xl font-bold mb-2 text-white">Join our Newsletter</h4>
                <p className="text-gray-400 text-sm">Get updates on Admission Dates & Results.</p>
              </div>
              <div className="flex w-full md:w-auto bg-white/10 p-1.5 rounded-xl border border-white/10 focus-within:border-brand-gold transition-colors">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="bg-transparent border-none outline-none px-4 py-2 text-sm w-full md:w-64"
                />
                <button className="bg-brand-red hover:bg-white hover:text-brand-red transition-all px-6 py-2 rounded-lg font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                  Join <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Middle Section: Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 py-16">

          {/* Quick Links */}
          <div className="col-span-1">
            <h5 className="font-bold mb-6 text-brand-gold uppercase tracking-widest text-xs">Quick Links</h5>
            <ul className="space-y-4 text-sm text-gray-400">
              {['Home', 'About Council', 'Courses', 'Affiliation', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href={`/${link.toLowerCase().replace(' ', '-')}`} className="hover:text-white hover:translate-x-2 transition-all inline-block flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-brand-red rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Student Corner */}
          <div className="col-span-1">
            <h5 className="font-bold mb-6 text-brand-gold uppercase tracking-widest text-xs">Student Corner</h5>
            <ul className="space-y-4 text-sm text-gray-400">
              {['Online Registration', 'Verify Certificate', 'Examination', 'Results', 'Student Login'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white hover:translate-x-2 transition-all inline-block">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h5 className="font-bold mb-6 text-brand-gold uppercase tracking-widest text-xs">Top Courses</h5>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>Physiotherapy</li>
              <li>Lab Technician (DMLT)</li>
              <li>Dialysis Technology</li>
              <li>O.T. Technician</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-2">
            <h5 className="font-bold mb-6 text-brand-gold uppercase tracking-widest text-xs">Head Office</h5>
            <ul className="space-y-5 text-sm text-gray-400">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-brand-red shrink-0" />
                <span>Shivpur varanasi , <br /> Uttar Pradesh - (221003)</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={20} className="text-brand-red shrink-0" />
                <span>+91 9415738544</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={20} className="text-brand-red shrink-0" />
                <span>councilupparamedical@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3. Bottom Section: Social & Copyright */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-xs">
            © {currentYear} UP Paramedical Council India. All Rights Reserved.
            <span className="block mt-1 italic">Registered under NITI Aayog & MSME Govt of India.</span>
          </p>

          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-red hover:text-white hover:border-brand-red transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg border border-white/5">
            <ShieldCheck size={16} className="text-brand-gold" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-gray-300">ISO 9001:2015 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;