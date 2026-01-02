import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  UserCheck, FileText, CreditCard, ShieldCheck,
  ArrowRight, CheckCircle2, HelpCircle, PhoneCall,
  Clock, Lock
} from 'lucide-react';

const studentPageData = {
  syllabus: {
    title: "Download Syllabus",
    tag: "Academic Curriculum",
    subtitle: "Access official course structures approved by the state council.",
    buttonText: "Generate PDF",
    iconColor: "text-blue-500",
    fields: [
      { name: "course", label: "Select Course", type: "select", options: ["DMLT", "Physiotherapy", "OT Technician", "Dialysis Tech"] },
      { name: "year", label: "Academic Year", type: "select", options: ["1st Year", "2nd Year"] }
    ]
  },
  registration: {
    title: "Student Registration",
    tag: "Enrollment 2026",
    subtitle: "Start your professional journey. Register for council certification.",
    buttonText: "Complete Registration",
    iconColor: "text-emerald-500",
    fields: [
      { name: "fname", label: "Full Name", type: "text", placeholder: "As per 10th Certificate" },
      { name: "college", label: "Affiliated College", type: "text", placeholder: "Search college name..." },
      { name: "email", label: "Personal Email", type: "email", placeholder: "mail@example.com" },
      { name: "phone", label: "WhatsApp Number", type: "tel", placeholder: "+91 XXXXX XXXXX" }
    ]
  },
  "check-certificate": {
    title: "Verify Certificate",
    tag: "Blockchain Verification",
    subtitle: "Instantly verify digital certificates and marksheets.",
    buttonText: "Validate Credentials",
    iconColor: "text-purple-500",
    fields: [
      { name: "enrollment", label: "Enrollment ID", type: "text", placeholder: "UPPC/REG/2026/001" },
      { name: "dob", label: "Date of Birth", type: "date" }
    ]
  },
  "submit-fee": {
    title: "Fee Payment",
    tag: "Secure Gateway",
    subtitle: "Submit your examination or registration fees via encrypted portal.",
    buttonText: "Pay Securely",
    iconColor: "text-brand-red",
    fields: [
      { name: "enrollment", label: "Student ID", type: "text", placeholder: "Enter your Enrollment No." },
      { name: "feeType", label: "Select Purpose", type: "select", options: ["Exam Fee", "Registration Fee", "Renewal"] },
      { name: "amount", label: "Payable Amount", type: "number", placeholder: "₹ 0.00" }
    ]
  }
};

const StudentPortalPage = () => {
  const { type } = useParams();
  const content = studentPageData[type] || studentPageData.registration;

  const getIcon = () => {
    switch (type) {
      case 'syllabus': return <FileText size={32} />;
      case 'submit-fee': return <CreditCard size={32} />;
      case 'check-certificate': return <ShieldCheck size={32} />;
      default: return <UserCheck size={32} />;
    }
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-20">
      {/* 1. Dynamic Hero Section */}
      <section className="relative pt-32 pb-24 bg-brand-dark text-white overflow-hidden">
        {/* 1. Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://globemedicare.org/wp-content/uploads/2023/05/lab-medicine-842452752_402879_5_v1.webp" // Replace with your image path
            alt="Student Life Background"
            className="w-full h-full object-cover opacity-40"
          />
          {/* Sophisticated Gradient Mask */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-white via-brand-dark/95 to-brand-red/20" />
          {/* Decorative White Skew (Glassmorphism Effect) */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-20 hidden lg:block" />
        </div>

        <div className="container-xl px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            {/* Golden Accent Line */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-[2px] bg-brand-gold" />
              <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-[10px]">
                {content.tag}
              </span>
            </div>

            {/* Dynamic Heading */}
            <h1 className="text-5xl md:text-7xl font-heading font-black mb-6 leading-tight text-white">
              {content.title.split(' ')[0]}
              <span className="text-brand-gold italic font-serif font-light ml-3">
                {content.title.split(' ').slice(1).join(' ')}
              </span>
            </h1>

            {/* Subtitle with Left Border */}
            <p className="text-gray-300 text-lg max-w-xl border-l-2 border-brand-red/30 pl-6 italic">
              {content.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Main Portal Interface */}
      <section className="container-xl px-6 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Form Card */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[2rem] shadow-2xl shadow-brand-dark/5 overflow-hidden"
            >
              {/* Form Header */}
              <div className="px-8 py-6 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-white shadow-sm ${content.iconColor}`}>
                    {getIcon()}
                  </div>
                  <h3 className="font-bold text-brand-dark uppercase tracking-tight">Portal Submission</h3>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  <Lock size={12} className="text-emerald-500" /> Secure SSL Encryption
                </div>
              </div>

              {/* Actual Form */}
              <div className="p-8 md:p-12">
                <form className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                    {content.fields.map((field, idx) => (
                      <div key={idx} className={field.name === 'college' ? "sm:col-span-2" : ""}>
                        <label className="text-[11px] font-black uppercase tracking-wider text-brand-dark/60 mb-3 block">
                          {field.label}
                        </label>
                        {field.type === 'select' ? (
                          <select className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-brand-gold focus:bg-white rounded-2xl transition-all outline-none text-sm font-medium">
                            {field.options.map(opt => <option key={opt}>{opt}</option>)}
                          </select>
                        ) : (
                          <input
                            type={field.type}
                            placeholder={field.placeholder}
                            className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-brand-gold focus:bg-white rounded-2xl transition-all outline-none text-sm font-medium"
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full bg-brand-dark text-white py-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] flex items-center justify-center gap-4 hover:bg-brand-red transition-all shadow-xl shadow-brand-red/10"
                  >
                    {content.buttonText} <ArrowRight size={18} />
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>

          {/* Sidebar Tools */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Help Box */}
            <div className="bg-brand-gold rounded-[2rem] p-8 text-brand-dark relative overflow-hidden group">
              <HelpCircle className="absolute -right-4 -top-4 w-24 h-24 opacity-10 group-hover:rotate-12 transition-transform" />
              <h4 className="text-xl font-black uppercase tracking-tighter mb-4">Need Help?</h4>
              <p className="text-sm font-medium opacity-80 mb-6 leading-relaxed">
                Facing issues with the portal? Our technical support team is available Mon-Sat (10AM - 5PM).
              </p>
              <a href="tel:+919415738544" className="flex items-center gap-3 font-black text-xs uppercase tracking-widest bg-brand-dark text-white w-fit px-6 py-3 rounded-xl shadow-lg">
                <PhoneCall size={16} /> Contact Support
              </a>
            </div>

            {/* Verification Steps */}
            <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm">
              <h4 className="font-bold text-brand-dark mb-6 flex items-center gap-2">
                <Clock size={18} className="text-brand-red" /> Process Timeline
              </h4>
              <div className="space-y-6">
                {[
                  { t: "Step 1", d: "Fill the digital form accurately" },
                  { t: "Step 2", d: "Document verification by council" },
                  { t: "Step 3", d: "Final approval & notification" }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-[10px] font-bold text-brand-red shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{step.t}</p>
                      <p className="text-xs font-bold text-brand-dark">{step.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. New FAQ Section */}
      <section className="py-24 container-xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-heading font-black text-brand-dark uppercase tracking-tighter">Frequently Asked <span className="text-brand-red">Questions</span></h2>
          <p className="text-gray-500 mt-2">Clear your doubts regarding the student portal</p>
        </div>
        <div className="max-w-3xl mx-auto grid gap-4">
          {[
            { q: "How long does verification take?", a: "Standard verification takes 7-10 working days after successful submission." },
            { q: "Can I edit my registration form?", a: "Once submitted, forms can only be edited by visiting the council office in person." },
            { q: "Is the online fee payment safe?", a: "Yes, we use 256-bit SSL encryption for all financial transactions." }
          ].map((faq, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-brand-gold transition-colors cursor-pointer group">
              <div className="flex justify-between items-center">
                <h5 className="font-bold text-brand-dark text-sm">{faq.q}</h5>
                <CheckCircle2 size={18} className="text-gray-300 group-hover:text-brand-gold transition-colors" />
              </div>
              <p className="text-gray-500 text-xs mt-3 leading-relaxed hidden group-hover:block animate-fade-in">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default StudentPortalPage;