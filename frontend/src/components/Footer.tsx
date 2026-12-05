import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Award } from 'lucide-react';
import wslogo from '../assets/wslogo.png';
import { submitForm, SUBMIT_ERROR_MESSAGE } from '../lib/submitForm';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [subscribeError, setSubscribeError] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSending) return;
    setIsSending(true);
    setSubscribeError('');
    try {
      await submitForm('Newsletter Subscription', { email });
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    } catch {
      setSubscribeError(SUBMIT_ERROR_MESSAGE);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: School Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md border border-slate-900 overflow-hidden">
                <img src={wslogo} alt="The World School Logo" className="w-8 h-8 object-contain" />
              </div>
              <span className="text-xl font-display font-extrabold text-white tracking-tight">
                THE WORLD <span className="text-brand-red">SCHOOL</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Empowering students with a global perspective, advanced technological skills, and deep human values. Providing quality education under the CBSE curriculum.
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-400 bg-slate-900 border border-slate-800 p-3 rounded-lg">
              <Award className="w-4 h-4 text-brand-gold shrink-0 animate-pulse-subtle" />
              <span>CBSE Affiliated School • Nursery to Grade X</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h4 className="text-white font-bold text-base mb-6 border-l-4 border-brand-red pl-3">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-semibold">
              <Link to="/" className="hover:text-white hover:underline transition-all">Home</Link>
              <Link to="/about" className="hover:text-white hover:underline transition-all">About Us</Link>
              <Link to="/academics" className="hover:text-white hover:underline transition-all">Academics</Link>
              <Link to="/facilities" className="hover:text-white hover:underline transition-all">Facilities</Link>
              <Link to="/admissions" className="hover:text-white hover:underline transition-all">Admissions</Link>
              <Link to="/gallery" className="hover:text-white hover:underline transition-all">Gallery</Link>
              <Link to="/achievements" className="hover:text-white hover:underline transition-all">Achievements</Link>
              <Link to="/events" className="hover:text-white hover:underline transition-all">Events</Link>
              <Link to="/transport" className="hover:text-white hover:underline transition-all">Transport</Link>
              <Link to="/career" className="hover:text-white hover:underline transition-all">Career</Link>
              <Link to="/contact" className="hover:text-white hover:underline transition-all col-span-2">Contact Us</Link>
            </div>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h4 className="text-white font-bold text-base mb-6 border-l-4 border-brand-red pl-3">
              Contact Info
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <span className="text-slate-400">
                  Lakhala Road, near bypass junction,<br />
                  Washim, Maharashtra - 444505
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-brand-red shrink-0" />
                <span className="text-slate-400">+91 98765 43210, 07252 234567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-brand-red shrink-0" />
                <span className="text-slate-400">info@theworldschoolwashim.edu.in</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-white font-bold text-base mb-6 border-l-4 border-brand-red pl-3">
              Stay Updated
            </h4>
            <p className="text-slate-400 text-sm mb-4">
              Subscribe to our monthly newsletter for school updates, event notices, and news.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-red transition-colors"
                />
                <button
                  type="submit"
                  disabled={isSending}
                  className="absolute right-1 top-1 bottom-1 bg-brand-red text-white px-3 rounded-md hover:bg-red-600 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
            {subscribed && (
              <p className="text-brand-teal text-xs font-semibold mt-2 animate-pulse-subtle">
                ✔ Successfully subscribed! Thank you.
              </p>
            )}
            {subscribeError && (
              <p className="text-brand-red text-xs font-semibold mt-2" role="alert">
                {subscribeError}
              </p>
            )}
            
            {/* Social Icons */}
            <div className="flex items-center space-x-4 mt-6">
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-red hover:text-white border border-slate-800 flex items-center justify-center transition-colors text-slate-400" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-red hover:text-white border border-slate-800 flex items-center justify-center transition-colors text-slate-400" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-red hover:text-white border border-slate-800 flex items-center justify-center transition-colors text-slate-400" aria-label="Instagram">
                <svg className="w-4 h-4 stroke-current fill-none stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-red hover:text-white border border-slate-800 flex items-center justify-center transition-colors text-slate-400" aria-label="Youtube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} The World School, Washim. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Use</a>
            <a href="#" className="hover:text-slate-300">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
