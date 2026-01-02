import React from 'react';
import { motion } from 'framer-motion';
import {
  FileText, CheckCircle, Search, CreditCard,
  Building2, Users, Microscope, Droplets, MapPin,
  ArrowRight, Landmark, HardHat
} from 'lucide-react';

const AffiliationPage = () => {
  const steps = [
    { icon: <FileText className="text-brand-red" />, title: "Application", desc: "Obtain the prescribed form from the Head Office for ₹750." },
    { icon: <Landmark className="text-brand-gold" />, title: "Submission", desc: "Submit signed documents with the required inspection & registration fees." },
    { icon: <Search className="text-brand-red" />, title: "Inspection", desc: "Physical verification of premises by an appointed Council team." },
    { icon: <CheckCircle className="text-brand-gold" />, title: "Approval", desc: "Grant of permanent or temporary affiliation based on report." },
  ];

  return (
    <div className="bg-white">
      {/* 1. Hero Header */}
      <section className="relative pt-32 pb-20 bg-brand-dark overflow-hidden">
        <div className="absolute inset-0 opacity-80">
          <img src="https://cache.careers360.mobi/media/article_images/2021/6/23/Top-Job-Opportunities-After-Pursuing-Diploma-in-Medical-Laborat_ASsgWEE.jpg" alt="Affiliation" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark/80 to-brand-dark" />
        </div>

        <div className="container-xl px-6 relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-brand-gold font-bold uppercase tracking-[0.5em] text-[10px] mb-4 block"
          >
            Institutional Partnerships
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6">
            Institutional <span className="text-brand-gold italic">Affiliation</span>
          </h1>
          <p className="max-w-3xl mx-auto text-gray-400 text-lg">
            Join the network of UP Paramedical Council. We provide the framework and certification
            required to conduct regular training classes for prescribed medical courses.
          </p>
        </div>
      </section>

      {/* 2. Process Flow */}
      <section className="py-20 bg-gray-50">
        <div className="container-xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative p-8 bg-white rounded-3xl border border-gray-100 shadow-sm"
              >
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6">
                  {step.icon}
                </div>
                <h4 className="text-brand-dark font-bold mb-2 uppercase text-sm tracking-widest">{step.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
                {i !== 3 && <ArrowRight className="absolute -right-4 top-1/2 -translate-y-1/2 text-gray-200 hidden md:block" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Main Requirements Grid */}
      <section className="py-24 px-6 container-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: Documents Required */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-2 h-8 bg-brand-red rounded-full" />
              <h2 className="text-3xl font-heading font-black text-brand-dark">Documentation <br /> Required</h2>
            </div>
            <div className="space-y-4">
              {[
                "Governing Body constitution & list of members",
                "Details of training courses offered",
                "Ownership proof or Rent Agreement of building",
                "Staff list with qualifications (Teaching/Supervisory)",
                "Building map with dimensions of labs & classrooms",
                "Inventory of Laboratory equipment & reagents",
                "Sources of specimens for practical training"
              ].map((text, i) => (
                <div key={i} className="flex gap-4 p-4 hover:bg-brand-light transition-colors rounded-2xl group">
                  <div className="mt-1"><CheckCircle size={18} className="text-brand-gold group-hover:text-brand-red" /></div>
                  <p className="text-gray-600 text-sm font-medium">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Fees & Charges Table */}
          <div
            className="
    bg-brand-dark
    rounded-[3rem]
    p-6 sm:p-10
    text-white
    shadow-2xl
    relative
    overflow-hidden
    w-full
  "
          >
            {/* Decorative Icon */}
            <Landmark className="absolute -bottom-10 -right-10 w-48 sm:w-64 h-48 sm:h-64 text-white/5 pointer-events-none" />

            {/* Heading */}
            <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 flex items-center gap-3 text-brand-gold">
              <Landmark size={22} /> Financial Structure
            </h3>

            {/* Fee List */}
            <div className="space-y-5 sm:space-y-6">

              {/* Item */}
              <div className="flex justify-between items-start sm:items-end border-b border-white/10 pb-4 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
                    Application Fee
                  </p>
                  <p className="font-bold text-sm sm:text-base">
                    Form & Prospectus
                  </p>
                </div>
                <p className="text-xl sm:text-2xl font-black text-brand-gold whitespace-nowrap">
                  ₹750
                </p>
              </div>

              {/* Item */}
              <div className="flex justify-between items-start sm:items-end border-b border-white/10 pb-4 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
                    Registration
                  </p>
                  <p className="font-bold text-sm sm:text-base">
                    Institutional Enrollment
                  </p>
                </div>
                <p className="text-xl sm:text-2xl font-black text-brand-gold whitespace-nowrap">
                  ₹15,000
                </p>
              </div>

              {/* Item with subtext */}
              <div className="flex justify-between items-start sm:items-end border-b border-white/10 pb-4 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
                    Inspection
                  </p>
                  <p className="font-bold text-sm sm:text-base">
                    Physical Verification
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl sm:text-2xl font-black text-brand-gold whitespace-nowrap">
                    ₹50,000
                  </p>
                  <p className="text-[10px] text-gray-400 leading-snug">
                    Up to 200km (+ ₹50/km extra)
                  </p>
                </div>
              </div>

              {/* Item */}
              <div className="flex justify-between items-start sm:items-end pt-3 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
                    Renewal
                  </p>
                  <p className="font-bold text-sm sm:text-base">
                    Annual Extension
                  </p>
                </div>
                <p className="text-xl sm:text-2xl font-black text-brand-red whitespace-nowrap">
                  ₹35,000
                </p>
              </div>
            </div>

            {/* Note */}
            <div className="mt-8 sm:mt-10 p-4 bg-white/5 rounded-xl sm:rounded-2xl border border-white/10 text-[10px] text-gray-400 leading-relaxed italic">
              * Note: All fees are non-refundable and non-adjustable. Council reserves
              the right to amend charges without prior notice.
            </div>
          </div>

        </div>
      </section>

      {/* 4. Basic Infrastructure Section */}
      <section className="py-24 bg-brand-light">
        <div className="container-xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-black text-brand-dark mb-4 uppercase">Infrastructure Norms</h2>
            <p className="text-gray-500">Minimum requirements for establishing a new paramedical institution.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Box 1 */}
            <div className="bg-white p-8 rounded-[2rem] shadow-sm">
              <Building2 className="text-brand-red mb-6" size={32} />
              <h4 className="font-bold mb-4 uppercase tracking-tighter">Space Requirements</h4>
              <ul className="space-y-3 text-xs text-gray-500 font-medium">
                <li className="flex justify-between"><span>Classroom:</span> <span className="text-brand-dark">200 sq.ft</span></li>
                <li className="flex justify-between"><span>Laboratory:</span> <span className="text-brand-dark">300 sq.ft</span></li>
                <li className="flex justify-between"><span>Administration:</span> <span className="text-brand-dark">100 sq.ft</span></li>
                <li className="flex justify-between"><span>Library:</span> <span className="text-brand-dark">100 sq.ft</span></li>
              </ul>
            </div>

            {/* Box 2 */}
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border-b-4 border-brand-gold">
              <Users className="text-brand-gold mb-6" size={32} />
              <h4 className="font-bold mb-4 uppercase tracking-tighter">Leadership</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Principal must hold an <b>MBBS / BHMS / BAMS / MD</b> or equivalent medical degree
                (B.Sc Nursing / DMLT acceptable for specific programs).
                Offices must be fully furnished with digital records.
              </p>
            </div>

            {/* Box 3 */}
            <div className="bg-white p-8 rounded-[2rem] shadow-sm">
              <Microscope className="text-brand-red mb-6" size={32} />
              <h4 className="font-bold mb-4 uppercase tracking-tighter">Medical Facilities</h4>
              <p className="text-xs text-gray-500 leading-relaxed mb-4">
                Establishment of a <b>Charitable Dispensary & Testing Lab</b> is mandatory for
                practical training. Separate toilets for men & women (40 sq.ft min).
              </p>
              <div className="flex items-center gap-2 text-[10px] font-bold text-brand-red">
                <Droplets size={14} /> WATER & ELECTRICITY MANDATORY
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Laboratory Reagents CTA */}
      <section className="py-16 container-xl px-6 text-center">
        <div className="p-12 border-2 border-dashed border-brand-gold/30 rounded-[3rem]">
          <h5 className="text-brand-dark font-black uppercase tracking-widest text-sm mb-6 flex items-center justify-center gap-3">
            <HardHat /> Lab Equipment Compliance
          </h5>
          <p className="text-gray-400 text-xs max-w-4xl mx-auto leading-loose">
            Institutes must maintain stocks of: Serum Cholesterol Kits, WBC/RBC Diluting fluids,
            Blood Grouping Kits, VDRL Kits, Widal Test Kits, Gram's Iodine, and GOD/POD Glucose Kits.
            All instruments and glassware must be of clinical grade.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AffiliationPage;