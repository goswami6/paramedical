import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Calendar, ArrowRight, Share2, Search, Newspaper, Megaphone } from 'lucide-react';

const newsData = [
  {
    id: 1,
    category: "Examination",
    date: "Oct 25, 2025",
    title: "Final Diploma Exams Schedule - Winter 2025",
    desc: "The Council has released the official timetable for the upcoming clinical and theory examinations for all diploma programs.",
    isUrgent: true
  },
  {
    id: 2,
    category: "Campus",
    date: "Oct 20, 2025",
    title: "New Advanced Radiology Lab Inauguration",
    desc: "We are proud to announce the opening of our state-of-the-art Radiology wing equipped with the latest diagnostic imaging technology.",
    isUrgent: false
  },
  {
    id: 3,
    category: "Admission",
    date: "Oct 15, 2025",
    title: "Direct Admission Open for 2026-27 Session",
    desc: "Applications are invited for Physiotherapy, Lab Technician, and O.T Technician courses. Limited seats available for council approval.",
    isUrgent: false
  },
  {
    id: 4,
    category: "Affiliation",
    date: "Oct 10, 2025",
    title: "New Affiliation Norms for Training Centers",
    desc: "The UP Paramedical Council has updated the infrastructure requirements for new institutions seeking affiliation.",
    isUrgent: false
  }
];

const NewsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNews = newsData.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Modern Header */}
      <section className="pt-32 pb-20 bg-brand-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-red/5 skew-x-12 translate-x-1/4" />
        
        <div className="container-xl px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-10 h-[2px] bg-brand-gold" />
              <span className="text-brand-gold font-bold uppercase tracking-[0.4em] text-[10px]">
                Council Bulletin
              </span>
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-8">
              News & <span className="text-brand-gold italic">Announcements</span>
            </h1>

            {/* Search Bar */}
            <div className="relative max-w-md">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text"
                placeholder="Search updates..."
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white focus:bg-white/10 focus:border-brand-gold transition-all outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Content Layout */}
      <section className="py-24 container-xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Main News Feed (8 Columns) */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-2xl font-heading font-black text-brand-dark uppercase tracking-tighter">Latest Stories</h2>
              <div className="h-[1px] flex-grow mx-8 bg-gray-100 hidden md:block" />
            </div>

            <div className="space-y-12">
              <AnimatePresence>
                {filteredNews.map((news, i) => (
                  <motion.article 
                    key={news.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group relative grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-12 border-b border-gray-100 last:border-0"
                  >
                    <div className="md:col-span-3">
                      <div className="flex flex-col">
                        <span className="text-3xl font-black text-brand-dark/10 group-hover:text-brand-red transition-colors">0{i+1}</span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-2 flex items-center gap-2">
                          <Calendar size={12} /> {news.date}
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-9">
                      <div className="flex items-center gap-3 mb-4">
                        <span className={`px-3 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${
                          news.isUrgent ? 'bg-brand-red text-white' : 'bg-brand-light text-brand-dark'
                        }`}>
                          {news.category}
                        </span>
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-brand-dark mb-4 group-hover:text-brand-red transition-colors leading-tight">
                        {news.title}
                      </h3>
                      <p className="text-gray-500 leading-relaxed mb-6 font-body italic">
                        "{news.desc}"
                      </p>
                      <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-dark hover:text-brand-gold transition-colors">
                        Read Full Release <ArrowRight size={14} />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Sidebar: Urgent Notice Board (4 Columns) */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-8">
              
              {/* Live Notice Board */}
              <div className="bg-brand-light rounded-[2.5rem] p-8 border border-brand-red/10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-2xl bg-brand-red flex items-center justify-center text-white animate-pulse">
                    <Megaphone size={20} />
                  </div>
                  <h3 className="font-heading font-black text-brand-dark uppercase tracking-tight">Flash Updates</h3>
                </div>

                <div className="space-y-6">
                  {[
                    "Admit cards for Para-medical practicals now available.",
                    "Last date for affiliation renewal: 31st Dec 2025.",
                    "Summer internship list for DMLT students published."
                  ].map((notice, i) => (
                    <div key={i} className="flex gap-4 group cursor-pointer">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-red flex-shrink-0" />
                      <p className="text-xs font-bold text-gray-600 group-hover:text-brand-red transition-colors leading-relaxed">
                        {notice}
                      </p>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-10 py-4 border-2 border-brand-dark rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-dark hover:text-white transition-all">
                  View All Notices
                </button>
              </div>

              {/* Newsletter Sub */}
              <div className="bg-brand-dark rounded-[2.5rem] p-8 text-white relative overflow-hidden">
                <Newspaper className="absolute -bottom-10 -right-10 text-white/5 w-40 h-40" />
                <h4 className="text-xl font-bold mb-4">Stay Updated</h4>
                <p className="text-gray-400 text-xs leading-relaxed mb-6">Receive council circulars directly in your inbox.</p>
                <div className="space-y-3">
                  <input type="email" placeholder="Email Address" className="w-full px-5 py-3 bg-white/10 border-none rounded-xl text-xs" />
                  <button className="w-full py-3 bg-brand-gold text-brand-dark font-black text-[10px] uppercase rounded-xl tracking-widest">Subscribe</button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default NewsPage;