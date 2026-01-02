import React from 'react';
import { Phone, Mail, Award, Facebook, Instagram, MessageCircle } from 'lucide-react';

const TopHeader = () => {
  return (
    /* Background: Deep Slate-900 for a premium feel */
    <div className="bg-[#0f172a] text-white py-2 px-4 md:px-8 font-body border-b border-[#e2b857]/20 relative z-[60]">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Left Side: Critical Contact Only on Mobile */}
        <div className="flex items-center gap-4 md:gap-8 text-[11px] md:text-[12px]">
          
          {/* Phone - Always Visible */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <Phone size={13} className="text-[#e2b857] group-hover:text-white transition-colors" />
            <a href="tel:+919415738544" className="text-gray-200 hover:text-[#e2b857] transition-colors font-semibold tracking-wide">
              +91 9415738544
            </a>
          </div>

          {/* Email - Hidden on Mobile, shown from Tablet up */}
          <div className="hidden sm:flex items-center gap-2 group cursor-pointer border-l border-gray-700 pl-4 md:border-none md:pl-0">
            <Mail size={13} className="text-[#e2b857] group-hover:text-white transition-colors" />
            <a href="mailto:councilupparamedical@gmail.com" className="text-gray-200 hover:text-[#e2b857] transition-colors font-medium tracking-wide">
              councilupparamedical@gmail.com
            </a>
          </div>

          {/* ISO Badge - Hidden on Mobile and Tablet, shown only on Large Desktop */}
          <div className="hidden lg:flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/10">
            <Award size={12} className="text-[#e2b857]" />
            <span className="text-[10px] font-bold tracking-[0.1em] text-gray-300 uppercase">
              ISO 9001:2015 Certified
            </span>
          </div>
        </div>

        {/* Right Side: Social Icons - Compact on Mobile */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3.5 md:gap-5">
            <SocialIcon href="#" icon={<Facebook size={14} />} hoverColor="hover:text-blue-500" />
            <SocialIcon href="#" icon={<Instagram size={14} />} hoverColor="hover:text-pink-500" />
            <SocialIcon href="#" icon={<MessageCircle size={14} />} hoverColor="hover:text-green-500" />
          </div>
          
          
        </div>

      </div>
    </div>
  );
};

// Sub-component for Social Icons
const SocialIcon = ({ href, icon, hoverColor }) => (
  <a 
    href={href} 
    className={`text-gray-400 transition-all duration-300 ${hoverColor} hover:scale-110 active:scale-95`}
  >
    {icon}
  </a>
);

export default TopHeader;