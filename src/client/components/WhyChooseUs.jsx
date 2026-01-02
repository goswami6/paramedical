import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, Globe, Users, Microscope, Sparkles } from 'lucide-react';

const benefits = [
  {
    title: "Government Recognized",
    desc: "Fully registered under NITI Aayog and MSME, ensuring your certification holds national value.",
    icon: <ShieldCheck className="text-brand-red" size={28} />,
  },
  {
    title: "Modern Lab Facilities",
    desc: "Hands-on training with latest medical equipment and diagnostic tools.",
    icon: <Microscope className="text-brand-gold" size={28} />,
  },
  {
    title: "Global Opportunities",
    desc: "Our curriculum is aligned with international standards for paramedical excellence.",
    icon: <Globe className="text-brand-red" size={28} />,
  },
  {
    title: "Expert Mentorship",
    desc: "Learn from doctors and senior paramedics with years of clinical experience.",
    icon: <Users className="text-brand-gold" size={28} />,
  }
];

const WhyChooseUs = () => {
  const { scrollYProgress } = useScroll();
  const yRange = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Container variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { type: "spring", stiffness: 100 } 
    },
  };

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* 1. Animated Background Decorative Blobs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-20 -right-20 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl -z-0"
      />

      <div className="container-xl px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          
          {/* Left: Content Area */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="flex items-center gap-2 text-brand-red font-bold uppercase tracking-[0.3em] text-xs mb-4">
                <Sparkles size={16} /> Our Core Strengths
              </span>
              <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-brand-dark mb-10 leading-tight">
                Why Students Trust <br /> 
                <span className="relative inline-block mt-2">
                  Our Council
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="absolute bottom-1 left-0 h-3 bg-brand-gold/20 -z-10"
                  />
                </span>
              </h2>
            </motion.div>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {benefits.map((item, idx) => (
                <motion.div 
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.03, 
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)" 
                  }}
                  className="p-8 rounded-3xl bg-brand-light border border-gray-100 group transition-all duration-300 relative overflow-hidden"
                >
                  {/* Hover Accent Reveal */}
                  <div className="absolute top-0 left-0 w-1 h-0 bg-brand-red group-hover:h-full transition-all duration-500" />
                  
                  <div className="mb-6 p-4 bg-white w-fit rounded-2xl shadow-sm group-hover:rotate-[360deg] transition-transform duration-700">
                    {item.icon}
                  </div>
                  <h4 className="text-lg font-bold text-brand-dark mb-3 tracking-tight group-hover:text-brand-red transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Interactive Image Stack with Parallax */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div 
              style={{ y: yRange }} // Parallax effect
              className="relative z-10"
            >
              {/* Main Image with a Reveal Animation */}
              <motion.div
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                whileInView={{ clipPath: "inset(0% 0 0 0)" }}
                transition={{ duration: 1.2, ease: "circOut" }}
                className="rounded-[2.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)]"
              >
                <img 
                  src="https://www.digirad.com/wp-content/uploads/2020/10/ir-suite-must-haves_e6962f83c904cc615fe28883dc83ac76_2000.jpg" 
                  alt="Medical Students" 
                  className="w-full h-[550px] object-cover hover:scale-105 transition-transform duration-1000"
                />
              </motion.div>
              
              {/* Floating Stat Card with Continuous Motion */}
              <motion.div 
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [2, -2, 2]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-10 -left-10 z-20 bg-brand-dark p-10 rounded-[2rem] shadow-2xl border border-white/10"
              >
                <div className="flex flex-col">
                  <span className="text-6xl font-extrabold text-brand-gold mb-2">12+</span>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold leading-relaxed">
                    Years of <br /> Educational <br /> Excellence
                  </div>
                  {/* Tiny animated pulse dot */}
                  <div className="mt-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-red rounded-full animate-ping" />
                    <span className="text-[9px] text-white/50 uppercase">Live Since 2012</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Background Geometric Pattern */}
            <div className="absolute -top-12 -right-12 w-64 h-64 border-[24px] border-brand-gold/5 rounded-full" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;