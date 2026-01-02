import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Users, Building2, Microscope, UserCheck } from 'lucide-react';

const stats = [
  {
    label: "Students Enrolled",
    value: 5000,
    suffix: "+",
    icon: <Users size={32} />,
  },
  {
    label: "Departments",
    value: 10,
    suffix: "+",
    icon: <Building2 size={32} />,
  },
  {
    label: "Research Labs",
    value: 20,
    suffix: "+",
    icon: <Microscope size={32} />,
  },
  {
    label: "Expert Staff",
    value: 200,
    suffix: "+",
    icon: <UserCheck size={32} />,
  }
];

const StatsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <section 
      ref={ref}
      className="relative py-24 bg-fixed bg-cover bg-center overflow-hidden"
      style={{ 
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)), url('/assets/images/background/stats-bg.jpg')` 
      }}
    >
      {/* Decorative Animated Circles */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="container-xl relative z-10 px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100 
              }}
              className="group text-center"
            >
              {/* Icon with Glowing Effect */}
              <div className="mx-auto w-20 h-20 mb-6 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-500 group-hover:bg-brand-red group-hover:border-brand-red group-hover:-translate-y-3 group-hover:shadow-[0_0_30px_rgba(196,30,32,0.4)]">
                <div className="text-brand-gold group-hover:text-white transition-colors">
                  {stat.icon}
                </div>
              </div>

              {/* Counter Number */}
              <div className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-2 flex justify-center items-center">
                {inView && (
                  <CountUp 
                    start={0} 
                    end={stat.value} 
                    duration={2.5} 
                    separator="," 
                  />
                )}
                <span className="text-brand-gold">{stat.suffix}</span>
              </div>

              {/* Label */}
              <p className="text-gray-400 font-body font-bold uppercase tracking-widest text-xs md:text-sm group-hover:text-white transition-colors">
                {stat.label}
              </p>
              
              {/* Bottom Decorative Line */}
              <div className="mt-4 w-8 h-1 bg-brand-gold mx-auto rounded-full group-hover:w-16 group-hover:bg-brand-red transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;