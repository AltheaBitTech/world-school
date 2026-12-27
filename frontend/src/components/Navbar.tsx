import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Award, CheckSquare, PhoneCall, ChevronDown, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import wslogo from '../assets/wslogo.png';
import { school } from '../data/school';

interface DropdownItem {
  name: string;
  path: string;
}

interface NavLink {
  name: string;
  path?: string;
  /** External URL or static file, opened in a new tab */
  href?: string;
  dropdown?: DropdownItem[];
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileDropdowns, setMobileDropdowns] = useState<Record<string, boolean>>({});
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: NavLink[] = [
    { name: 'Home', path: '/' },
    {
      name: 'About Us',
      dropdown: [
        { name: 'About School', path: '/about' },
        { name: 'Achievements', path: '/achievements' },
        { name: 'Careers', path: '/career' },
      ],
    },
    {
      name: 'Academics',
      dropdown: [
        { name: 'Programs & Curriculum', path: '/academics' },
        { name: 'Facilities', path: '/facilities' },
        { name: 'Transport Network', path: '/transport' },
      ],
    },
    {
      name: 'Life at School',
      dropdown: [
        { name: 'Photo Gallery', path: '/gallery' },
        { name: 'Upcoming Events', path: '/events' },
      ],
    },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Contact', path: '/contact' },
    { name: 'Mandatory Public Disclosure', href: school.disclosureUrl },
  ];

  const isLinkActive = (link: NavLink) => {
    if (link.path) {
      return location.pathname === link.path;
    }
    if (link.dropdown) {
      return link.dropdown.some((item) => location.pathname === item.path);
    }
    return false;
  };

  const toggleMobileDropdown = (name: string) => {
    setMobileDropdowns((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <header className="fixed top-0 w-full z-50 flex flex-col transition-all duration-300">
      
      {/* 1. Top Utility Bar */}
      <AnimatePresence>
        {!scrolled && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-900 text-slate-300 border-b border-slate-800 py-2 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0 text-[11px] md:text-xs font-semibold">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 lg:gap-x-6">
                <a href={`tel:${school.phones.landline.tel}`} className="flex items-center space-x-1.5 text-brand-gold hover:text-white transition-colors" title="Landline">
                  <Phone className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                  <span>{school.phones.landline.display}</span>
                </a>
                <a href={`tel:${school.phones.office.tel}`} className="flex items-center space-x-1.5 text-brand-gold hover:text-white transition-colors" title="Admission enquiry">
                  <PhoneCall className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                  <span>{school.phones.office.display}</span>
                </a>
                <a href={`https://wa.me/${school.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 text-brand-gold hover:text-white transition-colors" title="WhatsApp">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>WhatsApp: {school.whatsappDisplay}</span>
                </a>
                <a href={`mailto:${school.email}`} className="hidden lg:flex items-center space-x-1.5 text-brand-gold hover:text-white transition-colors">
                  <Mail className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                  <span>{school.email}</span>
                </a>
              </div>
              
              <div className="flex items-center space-x-4">
                <span className="flex items-center space-x-1 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full text-slate-300">
                  <Award className="w-3.5 h-3.5 text-brand-gold mr-1" />
                  <span>CBSE Aff. No. {school.affiliationNo} • School Code {school.schoolCode}</span>
                </span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider hidden xl:inline">
                  Playgroup to Grade X
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-350 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-md py-1.5'
            : 'bg-white/90 backdrop-blur-xs py-3 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo Brand */}
            <Link to="/" className="flex items-center space-x-3 group shrink-0">
              <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-md border border-slate-200/80 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                <img src={wslogo} alt="The World School Logo" className="w-9 h-9 object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl lg:text-2xl font-display font-extrabold tracking-tight text-brand-blue leading-none">
                  THE WORLD <span className="text-brand-red">SCHOOL</span>
                </span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">
                  Washim • CBSE Affiliated
                </span>
              </div>
            </Link>

            {/* Desktop Nav Items */}
            <div className="hidden xl:flex items-center space-x-0.5">
              {navLinks.map((link) => {
                const isActive = isLinkActive(link);
                
                if (link.dropdown) {
                  return (
                    <div key={link.name} className="relative group py-2">
                      <button
                        className={`flex items-center space-x-1 text-[13px] whitespace-nowrap font-extrabold px-2.5 py-2 transition-all duration-300 rounded-lg cursor-pointer ${
                          isActive
                            ? 'text-brand-red font-black'
                            : 'text-slate-600 hover:text-brand-red hover:bg-slate-50/50'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180" />
                      </button>
                      
                      {/* Active Indicator Under Dropdown Header */}
                      {isActive && (
                        <motion.span
                          layoutId="activeNavTab"
                          className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-red rounded-full z-0"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}

                      {/* Dropdown Menu Container */}
                      <div className="absolute top-full left-0 mt-2 w-56 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-xl opacity-0 scale-95 translate-y-1 invisible group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-hover:visible transition-all duration-200 z-50 p-1.5">
                        {link.dropdown.map((subItem) => {
                          const isSubActive = location.pathname === subItem.path;
                          return (
                            <Link
                              key={subItem.path}
                              to={subItem.path}
                              className={`block px-3.5 py-2.5 rounded-xl text-xs xl:text-sm font-extrabold transition-all duration-200 ${
                                isSubActive
                                  ? 'text-brand-red bg-brand-red/5 font-black'
                                  : 'text-slate-600 hover:text-brand-red hover:bg-slate-50'
                              }`}
                            >
                              {subItem.name}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                if (link.href) {
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank" rel="noopener noreferrer"
                      className="text-[13px] font-extrabold leading-tight px-2.5 py-2 rounded-lg text-slate-600 hover:text-brand-red hover:bg-slate-50/50 transition-all duration-300"
                    >
                      <span className="block w-max max-w-32">{link.name}</span>
                    </a>
                  );
                }

                return (
                  <Link
                    key={link.path}
                    to={link.path!}
                    className={`relative text-[13px] whitespace-nowrap font-extrabold px-2.5 py-2 transition-all duration-300 rounded-lg group ${
                      isActive
                        ? 'text-brand-red font-black'
                        : 'text-slate-600 hover:text-brand-red hover:bg-slate-50/50'
                    }`}
                  >
                    <span className="relative z-10">{link.name}</span>
                    
                    {!isActive && (
                      <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-brand-red/40 rounded-full transition-all duration-300 group-hover:w-2/3" />
                    )}

                    {isActive && (
                      <motion.span
                        layoutId="activeNavTab"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-red rounded-full z-0"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
              
              <Link
                to="/admissions"
                className="flex items-center space-x-2 bg-gradient-to-r from-brand-red to-rose-600 text-white px-4.5 py-2.5 rounded-xl font-bold text-[13px] whitespace-nowrap shadow-md shadow-brand-red/20 hover:shadow-lg hover:shadow-brand-red/35 hover:scale-[1.03] active:scale-95 transition-all ml-3 border border-transparent"
              >
                <CheckSquare className="w-4 h-4" />
                <span>Apply Now</span>
              </Link>
            </div>

            {/* Mobile menu action button */}
            <div className="xl:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-600 hover:text-brand-blue p-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="xl:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="px-4 pt-3 pb-24 md:pb-8 space-y-1 max-h-[calc(100dvh-11rem)] overflow-y-auto">
                {navLinks.map((link) => {
                  const isActive = isLinkActive(link);

                  if (link.dropdown) {
                    const isDropdownOpen = !!mobileDropdowns[link.name];
                    return (
                      <div key={link.name} className="border-b border-slate-50 pb-1">
                        <button
                          onClick={() => toggleMobileDropdown(link.name)}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-base font-bold transition-all text-left ${
                            isActive ? 'text-brand-red' : 'text-slate-700'
                          }`}
                        >
                          <span>{link.name}</span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>
                        
                        {isDropdownOpen && (
                          <div className="pl-6 space-y-1 py-1">
                            {link.dropdown.map((subItem) => (
                              <Link
                                key={subItem.path}
                                to={subItem.path}
                                onClick={() => setIsOpen(false)}
                                className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                                  location.pathname === subItem.path
                                    ? 'text-brand-red bg-brand-red/5'
                                    : 'text-slate-500 hover:text-brand-blue hover:bg-slate-50'
                                }`}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  if (link.href) {
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        target="_blank" rel="noopener noreferrer"
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-3 rounded-lg text-base font-bold text-slate-600 hover:text-brand-red hover:bg-slate-50 transition-all"
                      >
                        {link.name}
                      </a>
                    );
                  }

                  return (
                    <Link
                      key={link.path}
                      to={link.path!}
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-3 rounded-lg text-base font-bold transition-all ${
                        location.pathname === link.path
                          ? 'text-brand-red bg-brand-red/5 border-l-4 border-brand-red'
                          : 'text-slate-600 hover:text-brand-red hover:bg-slate-50'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
                
                <div className="pt-4 px-4 flex flex-col space-y-3">
                  <Link
                    to="/admissions"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center space-x-2 bg-gradient-to-r from-brand-red to-rose-600 text-white py-3 rounded-xl font-bold text-center shadow-lg"
                  >
                    <CheckSquare className="w-5 h-5" />
                    <span>Apply Online</span>
                  </Link>
                  <a
                    href={`tel:${school.phones.office.tel}`}
                    className="flex items-center justify-center space-x-2 border border-slate-200 text-slate-700 py-3 rounded-xl font-bold text-center bg-slate-50 hover:bg-slate-100"
                  >
                    <PhoneCall className="w-5 h-5 text-brand-blue" />
                    <span>Call Admissions Desk ({school.phones.office.display})</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
