import { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('school_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('school_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('school_cookie_consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 22 }}
          className="fixed bottom-24 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-40 bg-slate-900 border border-slate-800 text-white rounded-2xl p-5 shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-start space-x-4">
            <div className="p-2.5 bg-brand-red/10 text-brand-red rounded-xl shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h5 className="font-display font-bold text-sm text-slate-100 mb-1">
                Cookie and Privacy Notice
              </h5>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                We use cookies to analyze site traffic, personalize content, and optimize your overall experience. By continuing, you agree to our policies.
              </p>
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleAccept}
                  className="bg-brand-red hover:bg-brand-red/90 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  Accept All
                </button>
                <button
                  onClick={handleDecline}
                  className="text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                >
                  Decline
                </button>
              </div>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="text-slate-500 hover:text-slate-300 transition-colors p-1"
              aria-label="Close Notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
