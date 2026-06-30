import { Link } from 'react-router-dom';
import { HelpCircle, Home, Calendar, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 relative overflow-hidden pt-20">
      {/* Background circles */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-brand-red/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-blue/5 rounded-full blur-3xl"></div>

      <div className="max-w-md w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex p-5 bg-brand-red/10 border border-brand-red/20 rounded-3xl text-brand-red mb-6"
        >
          <HelpCircle className="w-16 h-16 animate-bounce" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl font-display font-black text-brand-blue mb-2"
        >
          404
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl font-display font-bold text-slate-800 mb-4"
        >
          Page Not Found
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-slate-500 text-sm mb-8 leading-relaxed"
        >
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let's get you back.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-3"
        >
          <Link
            to="/"
            className="flex items-center justify-center space-x-2 bg-gradient-to-r from-brand-red to-rose-600 hover:from-brand-red hover:to-rose-600 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-transform duration-200 active:scale-95 text-sm cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/admissions"
              className="flex items-center justify-center space-x-1.5 border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-xl text-xs transition-all active:scale-95 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-brand-red" />
              <span>Admissions</span>
            </Link>
            <Link
              to="/contact"
              className="flex items-center justify-center space-x-1.5 border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-xl text-xs transition-all active:scale-95 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-brand-blue" />
              <span>Contact Us</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
