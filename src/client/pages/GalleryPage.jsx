import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Camera, MapPin, Layers } from 'lucide-react';

const galleryData = [
  { id: 1, category: "Campus", title: "Main Building", img: "https://www.paramedicalinstitute.in/wp-content/uploads/2020/09/unnamed-3.jpg" },
  { id: 2, category: "Labs", title: "Pathology Lab", img: "https://nctaindia.in/images/course/image_5edc4c02-e264-4d27-8dae-d133554a2e3c.jpg" },
  { id: 3, category: "Events", title: "Convocation 2025", img: "https://dl.geu.ac.in/uploads/image/event3-2.jpg" },
  { id: 4, category: "Labs", title: "Radiology Suite", img: "https://www.digirad.com/wp-content/uploads/2020/10/ir-suite-must-haves_e6962f83c904cc615fe28883dc83ac76_2000.jpg" },
  { id: 5, category: "Campus", title: "Student Library", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyw5AJ4UMDhRYKV64AxKtHtsVbwoCAGmTXxg&s" },
  { id: 6, category: "Events", title: "Medical Seminar", img: "https://cdn.prod.website-files.com/656931bf63931ea93ef3d6da/679e40dd44947927613a1f33_Medical%20Conferences.jpg" },
  { id: 7, category: "Labs", title: "Physiotherapy Center", img: "https://reliva.in/wp-content/uploads/2024/01/Reliva-physiotherapy-clinic-in-powai-saki-vihar-mumbai.webp" },
  { id: 8, category: "Campus", title: "Cafeteria", img: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Infosys.Electronic.City.Cafeteria.JPG" },
  { id: 9, category: "Affiliation", title: "Council Inspection", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIfgvNcRi0sGq60KAj_F3JSEXPMlayDB-xTg&s" },
];

const GalleryPage = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImg, setSelectedImg] = useState(null);

  const categories = ['All', 'Campus', 'Labs', 'Events'];

  const filteredImages = filter === 'All'
    ? galleryData
    : galleryData.filter(item => item.category === filter);

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Page Header */}
      <section className="relative pt-32 pb-16 bg-brand-dark overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="assets/images/bg/gallery-hero.jpg"
            className="w-full h-full object-cover"
            alt=""
          />
          <div className="absolute inset-0 bg-brand-dark/80" />
        </div>

        <div className="container-xl px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <span className="text-brand-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">
              Visual Journey
            </span>
            <h1 className="text-4xl md:text-7xl font-heading font-extrabold text-white mb-6 leading-tight">
              Our <span className="text-brand-gold italic">Campus</span> Life
            </h1>

            {/* FILTER PILLS - MOBILE OPTIMIZED 
          1. 'flex-nowrap' + 'overflow-x-auto' allows side-scrolling on phones.
          2. 'md:flex-wrap' + 'md:justify-center' restores the grid look on desktop.
          3. 'scrollbar-hide' ensures the ugly scrollbar doesn't show.
      */}
            <div className="mt-10 flex items-center justify-start md:justify-center gap-3 overflow-x-auto pb-4 md:pb-0 flex-nowrap md:flex-wrap no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`
              /* Structure */
              px-6 md:px-8 py-3 rounded-full 
              /* Typography */
              text-[10px] font-bold uppercase tracking-widest whitespace-nowrap
              /* Transitions */
              transition-all duration-300 transform active:scale-95
              /* Logic-based colors */
              ${filter === cat
                      ? 'bg-brand-red text-white shadow-lg shadow-brand-red/30 ring-2 ring-brand-red ring-offset-2 ring-offset-brand-dark'
                      : 'text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white'
                    }
            `}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Gallery Grid */}
      <section className="py-20 container-xl px-6">
        <motion.div layout className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filteredImages.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative group cursor-pointer break-inside-avoid rounded-3xl overflow-hidden shadow-sm"
                onClick={() => setSelectedImg(item)}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-brand-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-brand-gold text-[10px] font-bold uppercase tracking-widest mb-2 block">{item.category}</span>
                      <h4 className="text-white font-bold text-lg">{item.title}</h4>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                      <Maximize2 size={18} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 3. Stats Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="container-xl px-6 grid grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="text-center">
            <Layers className="mx-auto mb-4 text-brand-red" />
            <h3 className="text-3xl font-black text-brand-dark">15+</h3>
            <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Advanced Labs</p>
          </div>
          <div className="text-center">
            <Camera className="mx-auto mb-4 text-brand-red" />
            <h3 className="text-3xl font-black text-brand-dark">500+</h3>
            <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Captured Moments</p>
          </div>
          <div className="text-center">
            <MapPin className="mx-auto mb-4 text-brand-red" />
            <h3 className="text-3xl font-black text-brand-dark">2</h3>
            <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Campus Wings</p>
          </div>
          <div className="text-center">
            <Maximize2 className="mx-auto mb-4 text-brand-red" />
            <h3 className="text-3xl font-black text-brand-dark">10k</h3>
            <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Sq. Ft Area</p>
          </div>
        </div>
      </section>

      {/* 4. Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-dark/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-10 right-10 text-white hover:text-brand-red transition-colors">
              <X size={40} />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImg.img}
                alt={selectedImg.title}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="mt-6 text-center">
                <span className="text-brand-gold font-bold uppercase tracking-widest text-xs">{selectedImg.category}</span>
                <h3 className="text-white text-2xl font-bold mt-2">{selectedImg.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryPage;