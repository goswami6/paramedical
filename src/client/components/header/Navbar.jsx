import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X, Plus, Minus } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);

  const toggleMobileSubmenu = (name) => {
    setMobileSubmenu(mobileSubmenu === name ? null : name);
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    {
      name: 'About Us',
      submenu: [
        { name: 'Who We Are', href: '/about/who-we-are' },
        { name: 'Registrar Message', href: '/about/registrar-message' },
        { name: 'Inspiration', href: '/about/inspiration' }
      ]
    },
    { name: 'Courses', href: '/courses' },
    { name: 'Affiliation', href: '/affiliation' },
    { name: 'Downloads', href: '/downloads' },
    {
      name: 'Student',
      submenu: [
        { name: 'Syllabus', href: '/student/syllabus' },
        { name: 'Registration', href: '/student/registration' },
        { name: 'Submit Fee', href: '/student/submit-fee' },
        { name: 'Check Certificate', href: '/student/check-certificate' }
      ]
    },
    {
      name: 'Fee',
      submenu: [
        { name: 'Admission Fee', href: '/fee/admission' },
        { name: 'Examination Fee', href: '/fee/examination' },
        { name: 'Registration Fee', href: '/fee/registration' }
      ]
    },
    { name: 'News', href: '/news' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
    {
      name: 'Login',
      isLogin: true,
      submenu: [
        { name: 'Admin Login', href: '/login/admin' },
        { name: 'Center Login', href: '/login/center' },
        { name: 'Student Login', href: '/login/student' }
      ]
    },
  ];

  return (
    <nav className="bg-brand-red sticky top-0 z-[100] shadow-xl font-heading">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo Placeholder (If needed here) */}
          <div className="md:hidden text-white font-bold text-lg tracking-tighter">
            UPPC <span className="text-brand-gold text-xs uppercase">India</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center justify-center w-full">
            <ul className="flex items-center">
              {navLinks.map((link) => (
                <li key={link.name} className="relative group">
                  <Link
                    to={link.href || '#'}
                    className={`px-4 py-6 text-white text-[12px] font-bold uppercase tracking-[0.1em] hover:text-brand-gold transition-all flex items-center gap-1.5 ${link.isLogin ? 'bg-black/10' : ''}`}
                  >
                    {link.name}
                    {link.submenu && <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-300 text-brand-gold" />}
                  </Link>

                  {/* Desktop Dropdown */}
                  {link.submenu && (
                    <div className="absolute left-0 top-full hidden group-hover:block w-[240px] pt-0">
                      <div className="bg-white shadow-2xl border-t-4 border-brand-gold rounded-b-2xl overflow-hidden transform origin-top transition-all duration-300">
                        {link.submenu.map((item) => (
                          <Link
                            key={item.name}
                            to={item.href}
                            className="block px-6 py-3.5 text-[13px] text-brand-dark hover:bg-brand-light hover:text-brand-red transition-all font-semibold border-b border-gray-50 last:border-none"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {isOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 w-80 bg-brand-dark transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out z-[110] shadow-2xl md:hidden flex flex-col`}
      >
        <div className="p-6 bg-brand-red flex justify-between items-center">
          {/* LOGO */}
          <img
            src="/logo.png"
            alt="Website Logo"
            className="h-10 w-auto object-contain"
          />
          <button onClick={() => setIsOpen(false)} className="text-white"><X size={24} /></button>
        </div>

        <ul className="flex-grow overflow-y-auto py-4">
          {navLinks.map((link) => (
            <li key={link.name} className="px-4">
              <div className="flex items-center justify-between">
                <Link
                  to={link.href || '#'}
                  onClick={() => !link.submenu && setIsOpen(false)}
                  className="py-4 text-gray-100 text-sm font-bold uppercase tracking-widest flex-grow"
                >
                  {link.name}
                </Link>
                {link.submenu && (
                  <button
                    onClick={() => toggleMobileSubmenu(link.name)}
                    className="p-4 text-brand-gold"
                  >
                    {mobileSubmenu === link.name ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                )}
              </div>

              {/* Mobile Submenu Accordion */}
              {link.submenu && (
                <div className={`overflow-hidden transition-all duration-300 ${mobileSubmenu === link.name ? 'max-h-96 opacity-100 mb-4' : 'max-h-0 opacity-0'}`}>
                  <ul className="bg-white/5 rounded-2xl ml-2">
                    {link.submenu.map((sub) => (
                      <li key={sub.name}>
                        <Link
                          to={sub.href}
                          onClick={() => setIsOpen(false)}
                          className="block py-3 px-6 text-gray-400 text-xs font-semibold hover:text-brand-gold border-l border-white/10"
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Overlay for Mobile Menu */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[105] md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;