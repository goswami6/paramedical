import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpenCheck, Microscope, Headset } from 'lucide-react';

const features = [
  {
    title: "Expert Faculty",
    desc: "Get clinical guidance from experienced medical professionals and industry mentors.",
    icon: <GraduationCap size={32} />,
    color: "group-hover:text-brand-red",
  },
  {
    title: "Quality Education",
    desc: "A curriculum designed to meet global healthcare standards and modern medical practices.",
    icon: <BookOpenCheck size={32} />,
    color: "group-hover:text-brand-red",
  },
  {
    title: "Practical Training",
    desc: "Equal emphasis on theoretical lessons and hands-on clinical laboratory practice.",
    icon: <Microscope size={32} />,
    color: "group-hover:text-brand-red",
  },
  {
    title: "24/7 Support",
    desc: "Dedicated support channels and WhatsApp groups for student queries and career help.",
    icon: <Headset size={32} />,
    color: "group-hover:text-brand-red",
  }
];

const Features = () => {
  return (
    <section className="relative z-20 -mt-16 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group bg-white p-8 rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_50px_-10px_rgba(196,30,32,0.15)] border-b-4 border-transparent hover:border-brand-red transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Icon Container */}
              <div className={`mb-6 w-16 h-16 flex items-center justify-center rounded-2xl bg-brand-light transition-colors duration-300 ${f.color}`}>
                <div className="text-brand-dark group-hover:text-brand-red transition-colors">
                  {f.icon}
                </div>
              </div>

              {/* Text Content */}
              <h4 className="text-lg font-heading font-bold text-brand-dark mb-3 tracking-tight">
                {f.title}
              </h4>
              <p className="text-sm text-gray-500 font-body leading-relaxed">
                {f.desc}
              </p>

              {/* Decorative Accent */}
              <div className="mt-6 w-8 h-1 bg-brand-gold/30 rounded-full group-hover:w-16 group-hover:bg-brand-gold transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;