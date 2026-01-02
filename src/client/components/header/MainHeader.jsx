import React from 'react';
import { Mail, GraduationCap } from 'lucide-react';
// Adjust path based on where your logo is

const MainHeader = () => {
  return (
    <div className="bg-white py-4 px-4 md:px-8 border-b border-gray-100 shadow-sm font-heading">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Brand Logo & Title */}
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="w-auto h-16 md:w-auto md:h-20 flex-shrink-0 transition-transform group-hover:scale-105">
            <img src="/logo.png" alt="UP Paramedical Council Logo" className="w-full h-full object-contain" />
          </div>
          
        </div>

        {/* Right Side: Contact & CTA */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-8">
          
          {/* Email Info (Hidden on very small screens) */}
          <div className="hidden sm:flex items-center gap-3 border-r border-gray-200 pr-8">
            <div className="p-3 bg-brand-light rounded-full">
              <Mail className="text-brand-red" size={20} strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Email Us</span>
              <a href="mailto:councilupparamedical@gmail.com" className="text-sm font-body font-semibold text-brand-dark hover:text-brand-red transition-colors">
                councilupparamedical@gmail.com
              </a>
            </div>
          </div>

          {/* Affiliation Button - "Modern Classy" style with brand colors */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-brand-gold rounded-lg blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <button className="relative flex items-center gap-2 bg-brand-red text-white px-6 py-3 rounded-lg font-bold text-xs md:text-sm tracking-wide shadow-xl hover:bg-brand-dark transition-all">
              <GraduationCap size={18} />
              AFFILIATION 2026-27
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MainHeader;