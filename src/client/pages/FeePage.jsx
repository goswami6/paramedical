import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, CheckCircle2, AlertCircle, ArrowLeft, Download } from 'lucide-react';

const feeData = {
  admission: {
    title: "Admission Fee Structure",
    subtitle: "New Institutional Enrollment 2026-27",
    amount: "₹15,000",
    description: "One-time fee for new institutes seeking permission to conduct regular training classes.",
    details: [
      "Application Form & Prospectus cost: ₹750",
      "Registration charges must be paid via Demand Draft or Bank Transfer.",
      "Fee is non-refundable regardless of affiliation status.",
      "Covers the initial administrative processing of the institutional file."
    ]
  },
  examination: {
    title: "Examination & Assessment Fee",
    subtitle: "Winter & Summer Cycle 2026",
    amount: "₹2,500",
    description: "Standard fee per student for semester/annual examinations including practical assessment.",
    details: [
      "Includes cost of Answer Sheets and Practical Material.",
      "Examination form must be submitted 30 days before the start date.",
      "Late fee of ₹500 applies after the deadline.",
      "Fee includes the issuance of a digital marksheet."
    ]
  },
  registration: {
    title: "Student Registration Fee",
    subtitle: "Council Enrollment & Verification",
    amount: "₹3,500",
    description: "Mandatory fee for every student to be enrolled in the UP Paramedical Council Database.",
    details: [
      "Includes issuance of a unique Enrollment Number.",
      "Valid for the entire duration of the specific diploma course.",
      "Required for appearing in council-conducted examinations.",
      "Verification of 10+2 documents is included in this charge."
    ]
  }
};

const FeePage = () => {
  const { type } = useParams(); // Gets 'admission', 'examination', or 'registration' from URL
  const content = feeData[type] || feeData.admission;

  return (
    <div className="bg-[#fafbfc] min-h-screen pb-20">
      {/* Header Section */}
      <section className="relative pt-32 pb-16 bg-brand-dark text-white overflow-hidden">
        {/* 1. Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://www.guts.ac.in/images/courses-img/laboratory.jpg" // Use a professional banking or medical office image
            alt="Fees Background"
            className="w-full h-full object-cover opacity-60"
          />
          {/* Dark Gradient Overlay for text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-white via-brand-dark/80 to-transparent" />
        </div>

        <div className="container-xl px-6 relative z-10">
          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-brand-gold text-xs font-bold uppercase tracking-widest mb-8 hover:text-white transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          {/* Dynamic Heading & Subtitle */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-heading font-black mb-4 leading-tight">
              {content.title.split(' ')[0]}{" "}
              <span className="text-brand-gold italic">
                {content.title.split(' ').slice(1).join(' ')}
              </span>
            </h1>
            <p className="text-gray-300 max-w-2xl text-lg font-medium">
              {content.subtitle}
            </p>
          </motion.div>
        </div>

        {/* Decorative Bottom Curve (Optional) */}
        <div className="absolute bottom-0 left-0 w-full h-12 bg-[#fafbfc] rounded-t-[3rem] z-20" />
      </section>

      <div className="container-xl px-6 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Main Content (8 Columns) */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-brand-light rounded-2xl flex items-center justify-center text-brand-red">
                  <CreditCard size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-brand-dark">Fee Details</h3>
                  <p className="text-gray-400 text-sm">Official Council Rates for 2026</p>
                </div>
              </div>

              <p className="text-gray-600 mb-10 text-lg leading-relaxed italic border-l-4 border-brand-gold pl-6">
                "{content.description}"
              </p>

              <div className="space-y-4">
                {content.details.map((item, index) => (
                  <div key={index} className="flex gap-4 p-5 bg-gray-50 rounded-2xl group hover:bg-brand-red/5 transition-colors">
                    <CheckCircle2 className="text-brand-gold group-hover:text-brand-red flex-shrink-0" size={20} />
                    <p className="text-gray-700 font-medium text-sm leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar (4 Columns) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Price Card */}
            <div className="bg-brand-red rounded-[2.5rem] p-10 text-white shadow-xl shadow-brand-red/20 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 opacity-80">Total Payable Amount</p>
              <h2 className="text-5xl font-black mb-6">{content.amount}</h2>
              <button className="w-full bg-white text-brand-red py-4 rounded-xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all">
                Pay Securely Online
              </button>
            </div>

            {/* Note Card */}
            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-4 text-brand-gold">
                <AlertCircle size={20} />
                <h4 className="font-bold uppercase text-xs tracking-widest">Payment Note</h4>
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">
                Fees can be deposited via <b>RTGS/NEFT</b> or <b>Bank Draft</b> in favor of
                "UP Paramedical Council India" payable at Delhi. Always keep a copy of the receipt.
              </p>
              <button className="flex items-center gap-2 mt-6 text-brand-red font-bold text-[10px] uppercase tracking-widest group">
                <Download size={14} /> Download Challan Form
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FeePage;