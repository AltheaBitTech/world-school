import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Phone, ChevronUp, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { school } from '../data/school';

const FloatingWidgets = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // WhatsApp link with prefilled text
  const whatsappUrl = `https://wa.me/${school.whatsapp}?text=Hello%2C%20I%20would%20like%20information%20about%20admissions%20for%20my%20child%20at%20The%20World%20School%2C%20Washim.`;

  return (
    <>
      {/* Floating Action Column (WhatsApp + Scroll to Top) */}
      <div className="fixed bottom-20 right-6 z-40 flex flex-col space-y-3 items-end md:bottom-6">
        {/* WhatsApp Button */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl hover:shadow-emerald-500/30 transition-all border border-emerald-400/20 group cursor-pointer"
          title="Inquiry on WhatsApp"
        >
          <span className="max-w-0 overflow-hidden font-bold text-sm group-hover:max-w-xs transition-all duration-500 ease-out whitespace-nowrap">
            Chat with Admissions
          </span>
          <MessageSquare className="w-6 h-6 fill-white" />
        </motion.a>

        {/* Scroll To Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              onClick={scrollToTop}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-blue hover:bg-brand-blue/95 border border-slate-700/30 text-white p-3.5 rounded-full shadow-2xl transition-all cursor-pointer"
              aria-label="Scroll to top"
            >
              <ChevronUp className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Sticky Mobile CTA Bottom Bar (ONLY visible on mobile <= 767px) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-md border-t border-slate-900 grid grid-cols-2 px-3 py-2.5 gap-3 shadow-2xl">
        <a
          href={`tel:${school.phones.office.tel}`}
          className="flex items-center justify-center space-x-2 bg-slate-900 border border-slate-800 text-white py-3 px-4 rounded-xl font-bold text-sm active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4 text-brand-red animate-bounce" />
          <span>Call Admissions</span>
        </a>
        <Link
          to="/admissions"
          className="flex items-center justify-center space-x-2 bg-gradient-to-r from-brand-red to-rose-600 text-white py-3 px-4 rounded-xl font-bold text-sm active:scale-95 transition-transform shadow-lg shadow-brand-red/10"
        >
          <Calendar className="w-4 h-4" />
          <span>Apply Online</span>
        </Link>
      </div>
    </>
  );
};

export default FloatingWidgets;
