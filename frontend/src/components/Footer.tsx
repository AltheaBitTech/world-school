import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Award } from 'lucide-react';
import wslogo from '../assets/wslogo.png';
import { submitForm, SUBMIT_ERROR_MESSAGE } from '../lib/submitForm';
import { school } from '../data/school';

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
              <span>
                CBSE Affiliated School • Playgroup to Grade X<br />
                Aff. No. {school.affiliationNo} • School Code {school.schoolCode}
              </span>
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
              <a href={school.disclosureUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all col-span-2">Mandatory Public Disclosure</a>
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
                  {school.address.line1}<br />
                  {school.address.line2}
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <span className="text-slate-400">
                  Landline: <a href={`tel:${school.phones.landline.tel}`} className="hover:text-white">{school.phones.landline.display}</a><br />
                  Admissions: <a href={`tel:${school.phones.office.tel}`} className="hover:text-white">{school.phones.office.display}</a><br />
                  WhatsApp: <a href={`https://wa.me/${school.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">{school.whatsappDisplay}</a>
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-brand-red shrink-0" />
                <a href={`mailto:${school.email}`} className="text-slate-400 hover:text-white">{school.email}</a>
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
              <a href={school.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-red hover:text-white border border-slate-800 flex items-center justify-center transition-colors text-slate-400" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z"/></svg>
              </a>
              <a href={school.socials.instagram} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-red hover:text-white border border-slate-800 flex items-center justify-center transition-colors text-slate-400" aria-label="Instagram">
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="0.75" className="fill-current"/></svg>
              </a>
              <a href={school.socials.youtube} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-red hover:text-white border border-slate-800 flex items-center justify-center transition-colors text-slate-400" aria-label="YouTube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
            <a href={school.socials.podarPrepFacebook} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-sm text-slate-400 hover:text-white hover:underline">
              Podar Prep Lakhala on Facebook
            </a>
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
