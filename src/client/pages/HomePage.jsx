import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { CheckCircle2, Award, BookOpen } from 'lucide-react';
import { ImageIcon, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect';

// Swiper Styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Features from '../components/Features';
import CourseSection from '../components/Courses';
import StatsSection from '../components/StatsSection';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import ContactSection from '../components/ContactSection';

const slides = [
  {
    image: "/banner1.png",
    title: "Future of",
    typewriter: ["Healthcare", "Medical Education"],
  },
  {
    image: "/banner2.png",
    title: "Your Path to",
    typewriter: ["Medical Careers", "Professional Success"],
  },
];


const partners = [
  { name: "ISO", src: "/brand logo/iso.png" },
  { name: "MSME", src: "/brand logo/msme.png" },
  { name: "NITI", src: "/brand logo/niti.png" },
  { name: "NSDC", src: "/brand logo/nsdc.png" },
  { name: "Health", src: "/brand logo/health.png" },
  { name: "Skill India", src: "/brand logo/skill.png" },
];
const images = [
  { id: 1, src: "https://sigmauniversity.ac.in/wp-content/uploads/2025/03/Medical-Laboratory-Technology-Set-to-Rule-the-World-Sigma-University.webp", size: "col-span-1 row-span-2", title: "Medical Lab" },
  { id: 2, src: "https://i.cdn.newsbytesapp.com/images/l20_1361529219291.jpg", size: "col-span-1 row-span-1", title: "Convocation" },
  { id: 3, src: "https://www.smart-academy.in/wp-content/uploads/2025/05/unnamed.jpg", size: "col-span-2 row-span-2", title: "Practical Session" },
  { id: 4, src: "https://content.jdmagicbox.com/v2/comp/lucknow/v1/0522px522.x522.250209134009.e4v1/catalogue/up-state-paramedical-council-bakshi-ka-talab-lucknow-dmlt-institutes-3t8feroy0z.jpg", size: "col-span-1 row-span-1", title: "Classroom" },
];

const HomePage = () => {
  return (
    <>
      <section className="relative h-[600px] md:h-[85vh] w-full overflow-hidden bg-brand-dark">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation, Pagination]}
          effect="fade"
          speed={1500}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop={true}
          navigation={{
            nextEl: '.custom-next',
            prevEl: '.custom-prev',
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          className="h-full w-full"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              {({ isActive }) => (
                <div className="relative h-full w-full flex items-center">

                  {/* 1. Background with Ken Burns Effect */}
                  <motion.div
                    initial={{ scale: 1.2 }}
                    animate={{ scale: isActive ? 1 : 1.2 }}
                    transition={{ duration: 8, ease: "easeOut" }}
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.3)), url(${slide.image})`
                    }}
                  />

                  {/* 2. Content */}
                  <div className="relative z-10 container-xl px-6">
                    <AnimatePresence>
                      {isActive && (
                        <div className="max-w-4xl">
                          {/* Premium Badge */}
                          <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            className="flex items-center gap-2 w-fit bg-brand-red/10 backdrop-blur-md border border-brand-red/20 px-4 py-1.5 rounded-full mb-6"
                          >
                            <Sparkles size={14} className="text-brand-gold animate-pulse" />
                            <span className="text-[10px] font-bold text-white uppercase tracking-widest">Official Council Portal</span>
                          </motion.div>

                          {/* Title & Typewriter */}
                          <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                          >
                            <h2 className="text-4xl md:text-7xl font-heading font-extrabold text-white leading-tight">
                              {slide.title} <br />
                              <span className="text-brand-gold italic min-h-[1.2em] block">
                                <Typewriter
                                  options={{
                                    strings: slide.typewriter,
                                    autoStart: true,
                                    loop: true,
                                    delay: 75,
                                    deleteSpeed: 50,
                                    wrapperClassName: "typewriter-text",
                                  }}
                                />
                              </span>
                            </h2>
                          </motion.div>

                          {/* Subtitle */}
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1, duration: 1 }}
                            className="text-gray-300 text-lg md:text-xl font-body mt-6 mb-10 max-w-xl border-l-2 border-brand-red pl-6"
                          >
                            {slide.subtitle}
                          </motion.p>


                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* 3. Improved Custom Navigation Arrows */}
        <div className="hidden md:flex absolute bottom-10 right-10 z-20 gap-4">
          <button className="custom-prev w-14 h-14 flex items-center justify-center border border-white/20 rounded-full text-white hover:bg-brand-red hover:border-brand-red transition-all group backdrop-blur-sm">
            <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <button className="custom-next w-14 h-14 flex items-center justify-center border border-white/20 rounded-full text-white hover:bg-brand-red hover:border-brand-red transition-all group backdrop-blur-sm">
            <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <style jsx global>{`
        .typewriter-text {
          text-shadow: 0 0 15px rgba(255, 215, 0, 0.3);
        }
        .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.5) !important;
          width: 12px !important;
          height: 12px !important;
        }
        .swiper-pagination-bullet-active {
          background: #c41e20 !important;
          width: 30px !important;
          border-radius: 6px !important;
        }
      `}</style>
      </section>

      <Features />

      {/* TrustSlider */}

      <section className="py-12 bg-white border-y border-gray-100 overflow-hidden">
        <div className="container-xl px-6 mb-8 text-center">
          <h5 className="text-brand-muted text-xs font-bold uppercase tracking-[0.3em] mb-2">
            Recognized & Registered By
          </h5>
          <div className="w-12 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        {/* Infinite Scroll Container */}
        <div className="relative flex overflow-x-hidden group">
          <div className="py-6 animate-marquee flex items-center min-w-full">
            {/* First Set of Logos */}
            {partners.map((logo, i) => (
              <div key={`logo-1-${i}`} className="flex-shrink-0 px-12 transition-all duration-500">
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-16 md:h-20 w-auto object-contain grayscale hover:grayscale-0 opacity-80 hover:opacity-100 transition-all cursor-pointer"
                />
              </div>
            ))}
            {/* Duplicate Set for Seamless Loop */}
            {partners.map((logo, i) => (
              <div key={`logo-2-${i}`} className="flex-shrink-0 px-12 transition-all duration-500">
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-16 md:h-20 w-auto object-contain grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all cursor-pointer"
                />
              </div>
            ))}
          </div>

          {/* Floating Gradient Overlay for "Fade Out" effect on edges */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-right from-white to-transparent z-10"></div>
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-left from-white to-transparent z-10"></div>
        </div>

        <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>
      </section>
      {/* AboutSection */}
      <section className="py-20 bg-brand-light overflow-hidden">
        <div className="container-xl px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* Left Side: Image with Decorative Elements */}
            <div className="w-full lg:w-1/2 relative">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
              >
                {/* Main Image */}
                <img
                  src="https://www.paramedicalcouncilup.org/images/paramedical/owl-carousel-images/peramedicalbanner1.jpg"
                  alt="UP Paramedical Council"
                  className="rounded-2xl shadow-2xl border-8 border-white w-full object-cover h-[450px]"
                />

                {/* Floating Experience Card */}
                <div className="absolute -bottom-10 -right-6 md:right-10 bg-brand-red p-6 rounded-2xl shadow-xl text-white hidden sm:block">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 rounded-lg">
                      <Award size={32} />
                    </div>
                    <div>
                      <p className="text-3xl font-bold">ISO</p>
                      <p className="text-xs uppercase tracking-widest opacity-80">9001:2015 Certified</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Background Square */}
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-gold/10 rounded-full -z-0 blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 border-l-4 border-b-4 border-brand-gold rounded-bl-3xl"></div>
            </div>

            {/* Right Side: Content */}
            <div className="w-full lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-red/5 border border-brand-red/10 rounded-full mb-4">
                  <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse"></span>
                  <span className="text-xs font-bold text-brand-red uppercase tracking-widest">About Our Council</span>
                </div>

                <h2 className="text-3xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-tight">
                  Welcome to <span className="text-brand-red">UP Paramedical</span> Council India
                </h2>

                <p className="text-gray-600 font-body leading-relaxed mb-8">
                  UP Paramedical Council India conducts autonomous paramedical programs designed to bridge the gap in healthcare education. Our mission is to provide quality education in specialized medical fields through nurturing knowledge and clinical expertise.
                </p>

                {/* Bullet Points */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {[
                    "Autonomous Programs",
                    "ISO 9001:2015 MSME Certified",
                    "Skill India (NSDC) Partner",
                    "Industry Focused Curriculum"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-brand-gold" />
                      <span className="font-body font-semibold text-brand-dark text-sm">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Important Disclaimer Box */}
                <div className="bg-white p-5 rounded-xl border-l-4 border-brand-gold shadow-sm mb-8">
                  <div className="flex gap-4">
                    <div className="text-brand-gold">
                      <BookOpen size={24} />
                    </div>
                    <p className="text-[13px] text-gray-500 italic">
                      <strong className="text-brand-dark block not-italic mb-1">Notice:</strong>
                      This is an autonomous institution and does not fall under the purview of UGC/AICTE/MCI. Registered under NITI AYOG-UP/2024/0461167.
                    </p>
                  </div>
                </div>

                {/* Action Button */}
                <button className="px-10 py-4 bg-brand-dark text-white rounded-lg font-bold uppercase text-xs tracking-[0.2em] hover:bg-brand-red transition-all duration-300 shadow-lg flex items-center gap-3">
                  Learn More About Us <CheckCircle2 size={16} />
                </button>
              </motion.div>
            </div>

          </div>
        </div>
      </section>
      <CourseSection isHomePage={true} />
      <StatsSection />
      <WhyChooseUs />
      <ContactSection />
      {/* gallery section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
        <div className="container-xl px-4 sm:px-6">

          {/* ===== SECTION HEADER ===== */}
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end mb-10 lg:mb-14 gap-6 text-center lg:text-left">
            <div className="max-w-2xl flex flex-col items-center lg:items-start">
              <span className="flex items-center gap-2 text-brand-red font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs mb-3">
                <ImageIcon size={14} /> Visual Journey
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-brand-dark leading-tight">
                Life at <span className="text-brand-gold italic">UP Paramedical</span> Council
              </h2>
            </div>

            <Link to="/gallery" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-brand-dark text-brand-dark font-bold rounded-full uppercase text-[11px] tracking-widest hover:bg-brand-dark hover:text-white transition-all duration-300 flex items-center justify-center gap-3 shadow-lg mx-auto lg:mx-0"
              >
                Explore Full Gallery <ArrowRight size={16} />
              </motion.button>
            </Link>
          </div>

          {/* ===== RESPONSIVE GRID ===== */}
          {/* Desktop: Grid with fixed auto-rows for the 'Bento' look.
            Mobile: Flex-column / Standard grid to prevent alignment issues.
        */}
          <div
            className="
            grid 
            grid-cols-1       /* Single column on mobile for perfect alignment */
            sm:grid-cols-2    /* 2 columns on tablets */
            lg:grid-cols-4    /* 4 columns on desktop */
            
            /* Row heights only applied on desktop to maintain Bento look */
            lg:auto-rows-[220px] 
            
            gap-4 sm:gap-6
          "
          >
            {images.map((img, index) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className={`
                ${img.size} /* This handles the spans defined in your data */
                
                /* Mobile Fix: Force aspect ratio so items look consistent when not spanned */
                aspect-[4/3] sm:aspect-auto 
                
                relative group overflow-hidden
                rounded-2xl sm:rounded-3xl
                bg-gray-100 shadow-sm
              `}
              >
                {/* IMAGE */}
                <img
                  src={img.src}
                  alt={img.title}
                  className="
                  w-full h-full object-cover
                  transition-transform duration-700
                  group-hover:scale-110
                "
                />

                {/* OVERLAY */}
                <div
                  className="
                  absolute inset-0
                  bg-brand-dark/60
                  opacity-0 group-hover:opacity-100
                  transition-all duration-500
                  flex flex-col items-center justify-center
                  backdrop-blur-[3px]
                  p-4
                "
                >
                  <div
                    className="
                    bg-white/20 p-3
                    rounded-full border border-white/30
                    text-white mb-3
                    translate-y-4 group-hover:translate-y-0 transition-transform duration-500
                  "
                  >
                    <Maximize2 size={20} />
                  </div>

                  <h4 className="text-white font-bold tracking-widest uppercase text-[10px] sm:text-xs text-center">
                    {img.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
      <Testimonials />
      
    </>
  );
}

export default HomePage;
















