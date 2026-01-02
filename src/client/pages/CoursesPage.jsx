import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Search } from 'lucide-react';
import CourseSection from '../components/Courses';

const CoursesPage = () => {
  // Scroll to top when page opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white">
      {/* 1. Academic Header Section */}
      <section className="relative pt-32 pb-20 bg-brand-dark overflow-hidden">
        {/* 1. Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://www.paramedicalinstitute.in/wp-content/uploads/2020/09/unnamed-3.jpg" // Replace with your image path
            alt="Background"
            className="w-full h-full object-cover opacity-50" // Lower opacity for better text contrast
          />
          {/* Gradient overlay to ensure text is readable even with bright images */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/90 via-brand-dark/60 to-brand-dark/90" />
        </div>

        {/* 2. Decorative Grid Pattern (kept on top of image for texture) */}
        <div
          className="absolute inset-0 opacity-10 z-10"
          style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
        />

        <div className="container-xl px-6 relative z-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-red/20 border border-brand-red/30 text-brand-gold text-[10px] font-bold uppercase tracking-widest mb-6">
              <BookOpen size={14} /> Academic Catalog 2026
            </div>

            <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6">
              Empowering the Next <br />
              <span className="text-brand-gold italic">Medical Pioneers</span>
            </h1>

            <p className="text-gray-200 text-lg leading-relaxed font-body">
              Explore our comprehensive range of 10+ government-approved paramedical diplomas.
              Designed for clinical excellence and career readiness.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Global Course Section (Full Mode) */}
      {/* We pass isHomePage={false} to show all 10 courses */}
      <CourseSection isHomePage={false} />

      {/* 3. Requirements Section */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="container-xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="p-10 bg-gray-50 rounded-[2.5rem]">
              <h4 className="text-brand-dark font-black uppercase text-xs tracking-widest mb-4">Eligibility</h4>
              <p className="text-gray-500 text-sm leading-relaxed">Most diploma courses require a 10+2 passing certificate with Physics, Chemistry, and Biology (PCB).</p>
            </div>
            <div className="p-10 bg-gray-50 rounded-[2.5rem]">
              <h4 className="text-brand-dark font-black uppercase text-xs tracking-widest mb-4">Duration</h4>
              <p className="text-gray-500 text-sm leading-relaxed">Courses range from 1 to 2 years including mandatory clinical internship at recognized hospitals.</p>
            </div>
            <div className="p-10 bg-gray-50 rounded-[2.5rem]">
              <h4 className="text-brand-dark font-black uppercase text-xs tracking-widest mb-4">Affiliation</h4>
              <p className="text-gray-500 text-sm leading-relaxed">All programs are strictly governed by the state paramedical council regulations.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CoursesPage;