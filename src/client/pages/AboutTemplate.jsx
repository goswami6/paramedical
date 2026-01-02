import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { aboutData } from '../data/aboutContent';
import { ChevronRight, Download, PhoneCall, Mail } from 'lucide-react';

const AboutTemplate = () => {
  const { slug } = useParams();
  const data = aboutData[slug];

  if (!data) return <div className="py-20 text-center font-heading">Content Not Found</div>;

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* 1. Enhanced Hero Banner */}
      <section className="relative h-[65vh] flex items-center overflow-hidden bg-brand-dark">
        <div className="absolute inset-0">
          <img 
            src={data.image} 
            className="w-full h-full object-cover opacity-40 scale-105" 
            alt={data.title} 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/60 to-transparent" />
        </div>
        
        <div className="container-xl px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl"
          >
            <span className="text-brand-gold font-bold uppercase tracking-[0.5em] text-[10px] mb-4 block">
              University Information Portal
            </span>
            <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white leading-tight">
              {data.title}
            </h1>
            <div className="h-2 w-24 bg-brand-red mt-6" />
          </motion.div>
        </div>
      </section>

      {/* 2. Main Layout Grid */}
      <div className="container-xl px-6 mt-16">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* LEFT: Detailed Content */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="lg:w-2/3"
          >
            <div className="prose prose-lg max-w-none">
              {data.content.map((paragraph, i) => (
                <p key={i} className={`text-gray-600 leading-relaxed text-lg mb-8 font-body ${i === 0 ? 'first-letter:text-7xl first-letter:font-bold first-letter:text-brand-red first-letter:mr-3 first-letter:float-left first-letter:mt-2' : ''}`}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Highlights Grid */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.highlights?.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl border-l-4 border-brand-gold group hover:bg-white hover:shadow-md transition-all">
                  <div className="w-2 h-2 rounded-full bg-brand-red group-hover:scale-150 transition-transform" />
                  <span className="text-sm font-bold text-brand-dark tracking-tight uppercase">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Premium Sidebar (Quick Links) */}
          <aside className="lg:w-1/3 space-y-8">
            <div className="sticky top-24 space-y-8">
              
              {/* Quick Links Card */}
              <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl p-8">
                <h3 className="text-xl font-heading font-extrabold text-brand-dark mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-brand-red rounded-full" />
                  Quick Links
                </h3>
                <nav className="space-y-2">
                  {['Who We Are', 'Registrar Message', 'Inspiration'].map((link) => (
                    <Link
                      key={link}
                      to={`/about/${link.toLowerCase().replace(/ /g, '-')}`}
                      className="flex items-center justify-between p-4 rounded-xl text-gray-500 font-bold text-xs uppercase tracking-widest hover:bg-brand-red hover:text-white transition-all group"
                    >
                      {link}
                      <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Downloads Card */}
              <div className="bg-brand-dark rounded-[2rem] p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/10 rounded-full -mr-10 -mt-10" />
                <h3 className="text-xl font-bold mb-4">Official Documents</h3>
                <p className="text-gray-400 text-sm mb-6">Download official notifications and affiliation forms.</p>
                <button className="w-full flex items-center justify-center gap-3 bg-brand-red py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-brand-dark transition-all">
                  <Download size={18} /> Download Brochure
                </button>
              </div>

              {/* Direct Support Card */}
              <div className="bg-brand-light rounded-[2rem] p-8 border border-brand-gold/20">
                <h4 className="text-brand-dark font-extrabold mb-4 uppercase text-xs tracking-widest">Need Assistance?</h4>
                <div className="space-y-4">
                  <a href="tel:+911234567890" className="flex items-center gap-4 text-brand-red hover:text-brand-dark transition-colors">
                    <PhoneCall size={20} />
                    <span className="font-bold">+91 1234 567 890</span>
                  </a>
                  <a href="mailto:info@uppc.com" className="flex items-center gap-4 text-brand-red hover:text-brand-dark transition-colors">
                    <Mail size={20} />
                    <span className="font-bold">info@uppc.com</span>
                  </a>
                </div>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </div>
  );
};

export default AboutTemplate;