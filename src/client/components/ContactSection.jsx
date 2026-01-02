import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Headset, ArrowRight } from 'lucide-react';

const ContactSection = () => {
  return (
    <section className="py-24 bg-[#f8fafc] relative overflow-hidden">
      {/* Subtle Background Text for Premium Feel */}
      <div className="absolute top-10 left-10 text-[15rem] font-bold text-gray-50/50 select-none pointer-events-none -z-0">
        UPPC
      </div>

      <div className="container-xl px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">

          {/* 1. Left: Institutional Info Card */}
          <div className="w-full lg:w-5/12 px-0 lg:px-0">
            {/* OUTER GRADIENT WRAP */}
            <div
              className="
      relative
      p-0 sm:p-1
      bg-gradient-to-br from-brand-gold/20 to-transparent
      rounded-none sm:rounded-[3.5rem]
    "
            >
              {/* INNER CARD */}
              <div
                className="
        bg-brand-dark
        rounded-none sm:rounded-[3.4rem]
        p-6 sm:p-10 md:p-14
        text-white
        shadow-2xl
        relative
        overflow-hidden
      "
              >
                {/* Decorative glow */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-red/20 rounded-full blur-3xl" />

                {/* ===== HEADER ===== */}
                <header className="mb-10 sm:mb-12">
                  <span className="flex items-center gap-3 text-brand-gold font-bold uppercase tracking-[0.35em] text-[10px] mb-5">
                    <div className="w-10 h-[1px] bg-brand-gold" />
                    Support Center
                  </span>

                  <h2 className="text-2xl sm:text-4xl font-heading font-extrabold mb-4 leading-tight">
                    Professional <br />
                    <span className="text-brand-gold italic">Assistance</span>
                  </h2>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    Our academic counselors are available to guide you through the
                    registration and affiliation process.
                  </p>
                </header>

                {/* ===== CONTACT ITEMS ===== */}
                <div className="space-y-6 sm:space-y-8">
                  {[
                    {
                      icon: <MapPin size={20} />,
                      title: "Headquarters",
                      detail: "Shivpur Varanasi, UP (221003)",
                    },
                    {
                      icon: <Phone size={20} />,
                      title: "Direct Helpline",
                      detail: "+91 9415738544",
                    },
                    {
                      icon: <Mail size={20} />,
                      title: "Official Email",
                      detail: "councilupparamedical@gmail.com",
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ x: 10 }}
                      className="flex items-start gap-4 sm:gap-6 group cursor-pointer"
                    >
                      <div
                        className="
                w-11 h-11 sm:w-12 sm:h-12
                rounded-2xl
                bg-white/5
                flex items-center justify-center
                group-hover:bg-brand-red
                group-hover:shadow-[0_0_20px_rgba(196,30,32,0.4)]
                transition-all duration-300
                flex-shrink-0
              "
                      >
                        <div className="text-brand-gold group-hover:text-white">
                          {item.icon}
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-brand-gold/60 font-bold mb-1">
                          {item.title}
                        </p>
                        <p className="text-sm text-gray-200 break-words">
                          {item.detail}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* ===== FOOTER ===== */}
                <div className="mt-12 sm:mt-14 pt-6 sm:pt-8 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                    Follow Our Updates
                  </span>

                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition-all cursor-pointer">
                    <ArrowRight size={14} className="-rotate-45" />
                  </div>
                </div>
              </div>
            </div>
          </div>


          {/* 2. Right: Modern Input Form */}
          <div className="w-full lg:w-7/12">
            <div className="max-w-2xl">
              <div className="mb-12">
                <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-brand-dark mb-4 tracking-tight">
                  Admissions <span className="text-brand-red">Enquiry</span>
                </h3>
                <div className="w-20 h-1.5 bg-brand-gold rounded-full" />
              </div>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                {/* Custom Input Wrapper for "Premium" look */}
                {[
                  { label: "Full Name", placeholder: "e.g. Rahul Sharma", type: "text" },
                  { label: "Email Address", placeholder: "rahul@gmail.com", type: "email" },
                  { label: "Phone Number", placeholder: "+91 0000 0000", type: "tel" },
                ].map((input, i) => (
                  <div key={i} className="relative group">
                    <label className="absolute -top-3 left-4 bg-white px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 group-focus-within:text-brand-red transition-colors z-10">
                      {input.label}
                    </label>
                    <input
                      type={input.type}
                      placeholder={input.placeholder}
                      className="w-full px-6 py-5 rounded-2xl bg-brand-light/30 border border-gray-100 focus:border-brand-red focus:bg-white outline-none transition-all text-sm font-medium"
                    />
                  </div>
                ))}

                <div className="relative group">
                  <label className="absolute -top-3 left-4 bg-white px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 group-focus-within:text-brand-red transition-colors z-10">
                    Interested Course
                  </label>
                  <select className="w-full px-6 py-5 rounded-2xl bg-brand-light/30 border border-gray-100 focus:border-brand-red focus:bg-white outline-none transition-all text-sm font-medium appearance-none">
                    <option>Choose specialization...</option>
                    <option>DMLT</option>
                    <option>Physiotherapy</option>
                  </select>
                </div>

                <div className="md:col-span-2 relative group">
                  <label className="absolute -top-3 left-4 bg-white px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 group-focus-within:text-brand-red transition-colors z-10">
                    Your Message
                  </label>
                  <textarea
                    rows="4"
                    placeholder="How can we assist you today?"
                    className="w-full px-6 py-5 rounded-2xl bg-brand-light/30 border border-gray-100 focus:border-brand-red focus:bg-white outline-none transition-all text-sm font-medium resize-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(196,30,32,0.2)" }}
                    whileTap={{ scale: 0.98 }}
                    className="group bg-brand-red text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-4 transition-all"
                  >
                    Submit Application <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;