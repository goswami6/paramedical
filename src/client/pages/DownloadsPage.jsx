import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Download, Search, FileCheck, 
  ExternalLink, Info, Filter, ArrowRight 
} from 'lucide-react';

const downloadCategories = ["All", "Student Forms", "College Forms", "Government Circulars"];

const documents = [
  {
    id: 1,
    category: "Student Forms",
    title: "Enrollment & Registration Form",
    size: "1.2 MB",
    type: "PDF",
    date: "Jan 2026",
    urgent: true
  },
  {
    id: 2,
    category: "College Forms",
    title: "Affiliation Renewal Application 2026-27",
    size: "2.5 MB",
    type: "DOCX",
    date: "Dec 2025",
    urgent: false
  },
  {
    id: 3,
    category: "Government Circulars",
    title: "Revised Paramedical Training Norms",
    size: "850 KB",
    type: "PDF",
    date: "Nov 2025",
    urgent: false
  },
  {
    id: 4,
    category: "Student Forms",
    title: "Correction in Marksheet Request Form",
    size: "450 KB",
    type: "PDF",
    date: "Oct 2025",
    urgent: false
  },
  {
    id: 5,
    category: "College Forms",
    title: "Infrastructure Inspection Checklist",
    size: "1.8 MB",
    type: "PDF",
    date: "Sep 2025",
    urgent: false
  }
];

const DownloadsPage = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDocs = documents.filter(doc => {
    const matchesTab = activeTab === "All" || doc.category === activeTab;
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-20">
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-24 bg-brand-dark text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-transparent" />
            <img 
              src="https://www.chitkara.edu.in/blogs/wp-content/uploads/2024/10/7-Key-Skills-You-Will-Learn-in-a-BSc-MLT.jpg" 
              className="w-full h-full object-cover opacity-20" 
              alt="" 
            />
        </div>

        <div className="container-xl px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-brand-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Official Documents</span>
            <h1 className="text-5xl md:text-7xl font-heading font-black mb-6">
              Download <span className="text-brand-gold italic">Center</span>
            </h1>
            
            {/* Search Bar */}
            <div className="relative max-w-xl mt-10">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input 
                type="text"
                placeholder="Search for forms, circulars, or notifications..."
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-white rounded-2xl text-brand-dark focus:ring-4 focus:ring-brand-gold/30 outline-none transition-all shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Filter Tabs - Mobile Responsive */}
      <div className="container-xl px-6 -mt-8 relative z-20">
        <div className="bg-white p-2 rounded-2xl shadow-xl flex items-center justify-start md:justify-center gap-2 overflow-x-auto no-scrollbar">
          {downloadCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                activeTab === cat 
                ? 'bg-brand-dark text-white shadow-lg' 
                : 'text-gray-400 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Document Grid */}
      <section className="container-xl px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main List */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between mb-8 border-b pb-4">
              <h3 className="text-sm font-black uppercase tracking-widest text-brand-dark flex items-center gap-2">
                <Filter size={16} /> Results ({filteredDocs.length})
              </h3>
            </div>

            <AnimatePresence mode='popLayout'>
              {filteredDocs.length > 0 ? (
                filteredDocs.map((doc) => (
                  <motion.div
                    key={doc.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="group bg-white p-5 md:p-6 rounded-[1.5rem] border border-gray-100 hover:border-brand-gold hover:shadow-xl transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                  >
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-2xl bg-brand-light flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors shrink-0">
                        <FileText size={28} />
                      </div>
                      <div>
                        {doc.urgent && (
                          <span className="text-[8px] font-black bg-brand-red text-white px-2 py-0.5 rounded uppercase tracking-tighter mb-1 inline-block">New Update</span>
                        )}
                        <h4 className="font-bold text-brand-dark group-hover:text-brand-red transition-colors leading-tight">
                          {doc.title}
                        </h4>
                        <div className="flex flex-wrap gap-4 mt-2">
                          <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1 uppercase tracking-widest">
                            <FileCheck size={12} /> {doc.type}
                          </span>
                          <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1 uppercase tracking-widest">
                            <Info size={12} /> {doc.size}
                          </span>
                        </div>
                      </div>
                    </div>

                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full md:w-auto px-6 py-3 bg-brand-dark text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brand-gold hover:text-brand-dark transition-all"
                    >
                      <Download size={14} /> Download
                    </motion.button>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-gray-200">
                  <p className="text-gray-400 font-medium">No documents found matching your search.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-6">
              
              <div className="bg-brand-gold p-8 rounded-[2rem] text-brand-dark">
                <h4 className="text-xl font-black uppercase tracking-tighter mb-4">Important Note</h4>
                <p className="text-sm font-medium leading-relaxed opacity-80 mb-6">
                  All documents provided here are official releases. Ensure you have the latest Adobe Reader to view PDF files.
                </p>
                <div className="space-y-3">
                  <a href="#" className="flex items-center justify-between p-4 bg-brand-dark/5 rounded-xl border border-brand-dark/10 hover:bg-brand-dark/10 transition-all group">
                    <span className="text-[10px] font-bold uppercase tracking-widest">Help Center</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                <h4 className="font-bold text-brand-dark mb-4">External Links</h4>
                <div className="space-y-4">
                  <a href="#" className="text-xs font-bold text-gray-500 hover:text-brand-red flex items-center justify-between border-b border-gray-50 pb-3">
                    DGME Official Website <ExternalLink size={14} />
                  </a>
                  <a href="#" className="text-xs font-bold text-gray-500 hover:text-brand-red flex items-center justify-between border-b border-gray-50 pb-3">
                    UP State Medical Faculty <ExternalLink size={14} />
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default DownloadsPage;