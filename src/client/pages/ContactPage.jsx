import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, Globe } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="bg-white">
      {/* 1. Hero Header */}
      <section className="relative pt-32 pb-20 bg-brand-dark overflow-hidden">
        {/* 1. Background Image with Opacity & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://www.digirad.com/wp-content/uploads/2020/10/ir-suite-must-haves_e6962f83c904cc615fe28883dc83ac76_2000.jpg" // Replace with your actual campus/office image
            alt="Contact Background"
            className="w-full h-full object-cover opacity-25"
          />
          {/* Radial gradient to focus the center and darken the edges */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/90 via-transparent to-brand-dark" />
        </div>

        {/* 2. Decorative Technical Grid Overlay */}
        <div
          className="absolute inset-0 opacity-10 z-10"
          style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
        />

        <div className="container-xl px-6 relative z-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold font-bold uppercase tracking-[0.5em] text-[10px] mb-4 block">
              Get In Touch
            </span>
            <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6">
              Contact <span className="text-brand-gold italic">Our Council</span>
            </h1>
            <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed">
              Have questions about affiliations, courses, or certifications? Our administrative
              team is here to assist you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Contact Info & Form Section */}
    <section className="py-16 sm:py-24">
  <div className="container-xl px-0 sm:px-6">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-16">

      {/* ===== LEFT : INFO CARDS ===== */}
      <div className="lg:col-span-4 space-y-6 px-4 sm:px-0">
        <div className="flex flex-col gap-6">

          {/* Phone Card */}
          <div className="group p-6 sm:p-8 bg-gray-50 rounded-none sm:rounded-[2.5rem] border border-transparent hover:border-brand-gold/30 hover:bg-white hover:shadow-xl transition-all duration-500">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-red shadow-sm mb-6 group-hover:scale-110 transition-transform">
              <Phone size={24} />
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
              Make a Call
            </p>
            <h4 className="text-lg sm:text-xl font-bold text-brand-dark">
              +91 9415738544
            </h4>
          </div>

          {/* Email Card */}
          <div className="group p-6 sm:p-8 bg-gray-50 rounded-none sm:rounded-[2.5rem] border border-transparent hover:border-brand-gold/30 hover:bg-white hover:shadow-xl transition-all duration-500">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-red shadow-sm mb-6 group-hover:scale-110 transition-transform">
              <Mail size={24} />
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
              Email Us
            </p>
            <h4 className="text-sm sm:text-lg font-bold text-brand-dark break-all sm:break-words">
              councilupparamedical@gmail.com
            </h4>
          </div>

          {/* Office Card */}
          <div className="group p-6 sm:p-8 bg-gray-50 rounded-none sm:rounded-[2.5rem] border border-transparent hover:border-brand-gold/30 hover:bg-white hover:shadow-xl transition-all duration-500">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-red shadow-sm mb-6 group-hover:scale-110 transition-transform">
              <MapPin size={24} />
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
              Corporate Office
            </p>
            <h4 className="text-lg sm:text-xl font-bold text-brand-dark">
              Shivpur, Varanasi (221003)
            </h4>
          </div>
        </div>
      </div>

      {/* ===== RIGHT : FORM ===== */}
      <div className="lg:col-span-8 bg-white rounded-none sm:rounded-[3rem] p-6 sm:p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100 w-full">

        <div className="mb-8 sm:mb-10">
          <h3 className="text-2xl sm:text-3xl font-heading font-black text-brand-dark mb-2">
            Send a Message
          </h3>
          <p className="text-gray-400 text-sm">
            Required fields are marked with an asterisk (*)
          </p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* First Name */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark ml-2">
              First Name *
            </label>
            <input
              type="text"
              placeholder="John"
              required
              className="w-full px-5 sm:px-6 py-4 bg-gray-50 border-none rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-brand-gold transition-all"
            />
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark ml-2">
              Last Name
            </label>
            <input
              type="text"
              placeholder="Doe"
              className="w-full px-5 sm:px-6 py-4 bg-gray-50 border-none rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-brand-gold transition-all"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark ml-2">
              Email Address *
            </label>
            <input
              type="email"
              placeholder="example@mail.com"
              required
              className="w-full px-5 sm:px-6 py-4 bg-gray-50 border-none rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-brand-gold transition-all"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark ml-2">
              Phone Number *
            </label>
            <input
              type="tel"
              placeholder="+91 00000 00000"
              required
              className="w-full px-5 sm:px-6 py-4 bg-gray-50 border-none rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-brand-gold transition-all"
            />
          </div>

          {/* Message */}
          <div className="md:col-span-2 space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark ml-2">
              Your Message
            </label>
            <textarea
              rows="4"
              placeholder="How can we help you?"
              className="w-full px-5 sm:px-6 py-4 bg-gray-50 border-none rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-brand-gold transition-all resize-none"
            />
          </div>

          {/* Button */}
          <div className="md:col-span-2 pt-2 sm:pt-4">
            <button
              type="submit"
              className="w-full sm:w-auto px-10 sm:px-12 py-4 sm:py-5 bg-brand-dark text-white rounded-xl sm:rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] hover:bg-brand-red shadow-xl shadow-brand-red/10 transition-all flex items-center justify-center gap-3 group"
            >
              Send Inquiry
              <Send
                size={16}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</section>


      {/* 3. Interactive Map Section */}
      <section className="h-[500px] w-full relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14421.439832267362!2d82.9557766!3d25.3592543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e2db26a57d091%3A0x6a2c2227163f2b6!2sShivpur%2C%20Varanasi%2C%20Uttar%20Pradesh%20221003!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale hover:grayscale-0 transition-all duration-700"
        ></iframe>

        {/* Floating Map Card */}
        <div className="hidden md:block absolute bottom-10 left-10 p-8 bg-white rounded-3xl shadow-2xl z-20 max-w-xs border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red">
              <Globe size={20} />
            </div>
            <div>
              <h5 className="font-bold text-brand-dark">Visit Us</h5>
              <p className="text-[10px] font-bold text-gray-400 uppercase">Varanasi Hub</p>
            </div>
          </div>
          <p className="text-gray-500 text-xs leading-relaxed mb-4">
            Our office is located in the heart of Shivpur, accessible via all major transport routes in Varanasi.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-black text-brand-red">
            <Clock size={14} /> MON - SAT: 10AM - 5PM
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;