import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PlusCircle, Clock, GraduationCap, ArrowRight, ShieldCheck } from 'lucide-react';

const courses = [
  { title: "Diploma in Physiotherapy", desc: "Advanced training in anatomy and physical rehabilitation techniques.", img: "https://indiragandhiparamedical.org.in/wp-content/uploads/2022/05/PHYSIOTHERAPY-LAB-3-1024x683.jpg", duration: "2 Years", link: "/diploma-in-physiotherapy" },
  { title: "Diploma in Lab Technician", desc: "Comprehensive study of clinical pathology and diagnostic procedures.", img: "https://www.dpmiindia.com/public/uploads/page_section_attributes/course-subcategory-1745058000.webp", duration: "2 Years", link: "/diploma-in-lab-technician" },
  { title: "Diploma in Dialysis", desc: "Specialized training in renal care and dialysis machine operation.", img: "https://my.clevelandclinic.org/-/scassets/images/org/health/articles/dialysis", duration: "2 Years", link: "/diploma-in-dialysis" },
  { title: "Diploma in O.T Technician", desc: "Clinical skills for operation theater management and surgical assistance.", img: "https://www.gehealthcare.in/-/jssmedia/markets/india/education/capacity-building-in-healthcare/ot-technician-course/stock-photo-portrait-of-male-surgeon-sta-2176446.jpg?h=612&iar=0&w=1200&rev=74ceb49d5c2b42bd968a9874da76ab41&hash=4046EC6B9050138C5F47649D5FDDDFA7", duration: "2 Years", link: "/diploma-in-o.t-technicial" },
  { title: "General Duty Assistant", desc: "Essential patient care skills for hospital and nursing home support.", img: "https://yourlifesaving.org/uploads/course/15560000010cardiac-care-technician.jpg", duration: "1 Year", link: "/general-duty-assistant" },
  { title: "Diploma in X-Ray Technician", desc: "Mastering radiographic imaging and radiation safety protocols.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxDJHpaHLbEYzdLA7eAVVuMdovZ4hGJSM6WA&s", duration: "2 Years", link: "/diploma-in-x-ray-technician" },
  { title: "Diploma in CMS ED", desc: "Community Medical Service & Essential Drugs for primary healthcare.", img: "https://csrtindia.com/assets/images/cmsed-community-medical-service.jpg", duration: "1.5 Years", link: "/cms-ed" },
  { title: "Emergency Trauma & Care", desc: "Critical training for emergency response and trauma management.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIRbqEgLv5aoqUNYEpfeS6MytZXIGfEBlmCA&s", duration: "2 Years", link: "/diploma-in-emergency-trama-and-care" },
  { title: "Radiology Technician", desc: "Advanced radiology techniques and diagnostic imaging science.", img: "https://www.concorde.edu/sites/default/files/styles/960x540/public/2023-09/radiology-tech.jpg.webp?h=c71d0c67&itok=EHll1Ws8", duration: "2 Years", link: "/diploma-in-radiology" },
  { title: "Diploma in PGDMLT", desc: "Post Graduate Diploma focusing on advanced medical lab research.", img: "https://www.paramedicalinstitute.in/wp-content/uploads/2020/09/unnamed-3.jpg", duration: "1 Year", link: "/diploma-in-pgdmlt" }
];

const CourseCard = ({ course, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: (index % 3) * 0.1 }}
    className="group bg-white rounded-[2.5rem] overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full"
  >
    <div className="relative h-60 overflow-hidden">
      <img src={course.img} alt={course.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
        <Link to={course.link} className="text-brand-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          View Detailed Syllabus <ArrowRight size={14} />
        </Link>
      </div>
      <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-md text-brand-red text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
        Council Approved
      </div>
    </div>

    <div className="p-8 flex flex-col flex-grow">
      <div className="flex items-center gap-4 mb-4">
        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-brand-red bg-brand-red/5 px-3 py-1 rounded-lg">
          <Clock size={12} /> {course.duration}
        </span>
        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          <ShieldCheck size={12} /> Certified
        </span>
      </div>
      <h3 className="text-lg font-heading font-extrabold text-brand-dark mb-3 group-hover:text-brand-red transition-colors duration-300 leading-snug">
        {course.title}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-2 font-body">{course.desc}</p>
      <div className="mt-auto">
        <Link to={course.link} className="flex items-center justify-center gap-3 w-full py-4 bg-brand-light text-brand-dark font-bold rounded-2xl group-hover:bg-brand-red group-hover:text-white transition-all duration-300 text-[10px] uppercase tracking-[0.15em]">
          <PlusCircle size={16} /> Course Details
        </Link>
      </div>
    </div>
  </motion.div>
);

const CourseSection = ({ isHomePage = false }) => {
  // Logic: If on home page, only show 6. Otherwise show all 10.
  const displayedCourses = isHomePage ? courses.slice(0, 6) : courses;

  return (
    <section className="py-24 bg-[#fafbfc] relative overflow-hidden">
      <div className="absolute top-0 right-0 p-20 opacity-[0.03] pointer-events-none">
        <GraduationCap size={400} />
      </div>

      <div className="container-xl px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-brand-red" />
              <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[10px]">
                Academic Programs 2026-27
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-brand-dark leading-tight">
              Professional <span className="text-brand-gold italic">Medical</span> Diplomas
            </h2>
          </div>
          
          {/* Top Button only shows if we are NOT on home page, or you can keep it as is */}
          {!isHomePage && (
             <div className="hidden md:block text-right">
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Total Programs</p>
                <span className="text-3xl font-heading font-black text-brand-red">10+</span>
             </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {displayedCourses.map((course, index) => (
            <CourseCard key={index} course={course} index={index} />
          ))}
        </div>

        {/* Explore More Button: Only appears if isHomePage is true */}
        {isHomePage && (
          <div className="mt-20 text-center">
            <Link 
              to="/courses" 
              className="inline-flex items-center gap-6 bg-brand-dark text-white px-12 py-6 rounded-[2rem] font-bold uppercase text-[11px] tracking-[0.2em] shadow-2xl hover:bg-brand-red transition-all group"
            >
              <span>Explore All 10+ Courses</span>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-brand-red transition-all">
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        )}

        {/* Support Banner (Optional: Only show on full courses page) */}
        {!isHomePage && (
            <div className="mt-24 p-12 bg-brand-dark rounded-[3rem] relative overflow-hidden text-center md:text-left md:flex items-center justify-between gap-10">
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Not sure which course to choose?</h3>
                <p className="text-gray-400">Speak with our academic counselors for career guidance.</p>
              </div>
              <button className="mt-8 md:mt-0 relative z-10 bg-brand-gold text-brand-dark px-10 py-5 rounded-2xl font-extrabold uppercase text-[10px] tracking-widest hover:scale-105 transition-all">
                Get Free Counseling
              </button>
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/10 rounded-full -mr-20 -mt-20 blur-3xl" />
            </div>
        )}
      </div>
    </section>
  );
};

export default CourseSection;