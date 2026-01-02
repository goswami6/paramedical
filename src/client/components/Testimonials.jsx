import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const testimonials = [
  {
    name: "Anjali Sharma",
    role: "DMLT Student",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "The practical training at UP Paramedical Council is exceptional. The labs are equipped with the latest diagnostic tools which gave me real-world confidence.",
  },
  {
    name: "Dr. Rahul Verma",
    role: "Hospital Administrator",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "We have hired several graduates from this council. Their technical knowledge and clinical discipline are far superior to other institutes.",
  },
  {
    name: "Sandeep Yadav",
    role: "Dialysis Technician",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    text: "The faculty here doesn't just teach from books; they mentor you for the career. I got placed in a top hospital immediately after my diploma.",
  },
  {
    name: "Priya Singh",
    role: "OT Technician",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "Choosing this council was the best decision for my career. The curriculum is very detailed and the support staff is always helpful.",
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#f8fafc] relative overflow-hidden group/section">
      {/* 1. Decorative Background Elements */}
      <Quote className="absolute -top-10 -left-10 text-brand-gold/5" size={400} />
      
      <div className="container-xl px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-brand-red font-bold uppercase tracking-[0.3em] text-xs">Student Success Stories</span>
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-brand-dark mt-3 leading-tight">
              Trusted by Thousands of
              <span className="text-brand-gold italic">Medical Professionals</span>
            </h2>
          </div>
          
          {/* Custom Navigation Buttons */}
          <div className="flex gap-4">
            <button className="prev-btn w-14 h-14 rounded-full border border-brand-dark/10 flex items-center justify-center hover:bg-brand-dark hover:text-white transition-all duration-300">
              <ChevronLeft size={24} />
            </button>
            <button className="next-btn w-14 h-14 rounded-full border border-brand-dark/10 flex items-center justify-center hover:bg-brand-dark hover:text-white transition-all duration-300">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* 2. Swiper Slider */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          navigation={{
            prevEl: '.prev-btn',
            nextEl: '.next-btn',
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-16 !overflow-visible"
        >
          {testimonials.map((item, idx) => (
            <SwiperSlide key={idx}>
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] border border-gray-50 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />
                    ))}
                  </div>

                  <p className="text-gray-500 text-lg leading-relaxed mb-10 font-body relative">
                    <span className="text-4xl text-brand-gold/20 absolute -top-4 -left-2 font-serif">"</span>
                    {item.text}
                  </p>
                </div>

                <div className="flex items-center gap-5 border-t border-gray-100 pt-8">
                  <div className="relative">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 rounded-2xl object-cover" 
                    />
                    <div className="absolute -bottom-2 -right-2 bg-brand-red text-white p-1 rounded-lg">
                      <Quote size={12} fill="currentColor" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark text-lg tracking-tight">{item.name}</h4>
                    <p className="text-brand-red text-xs font-bold uppercase tracking-widest">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* 3. Global Styles for Swiper Pagination */}
      <style>
        {`
          .swiper-pagination-bullet-active {
            background: #C41E20 !important; /* Your Brand Red */
            width: 25px !important;
            border-radius: 5px !important;
          }
          .swiper-pagination {
            bottom: 0 !important;
          }
        `}
      </style>
    </section>
  );
};

export default Testimonials;