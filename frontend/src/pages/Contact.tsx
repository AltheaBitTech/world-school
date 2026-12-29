import { useState } from 'react';
import { Mail, Phone, MapPin, Globe, CheckCircle, UserCheck, AlertCircle, Star, ArrowUpRight, PenLine } from 'lucide-react';
import { submitForm, SUBMIT_ERROR_MESSAGE } from '../lib/submitForm';
import { school } from '../data/school';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    department: '',
    message: '',
    captcha: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleValidate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Full name is required.";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      errs.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      errs.email = "Invalid email format.";
    }

    const mobRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile) {
      errs.mobile = "Mobile number is required.";
    } else if (!mobRegex.test(formData.mobile)) {
      errs.mobile = "Invalid 10-digit number.";
    }

    if (!formData.department) errs.department = "Please select a department.";
    if (!formData.message.trim()) errs.message = "Message text is required.";

    if (formData.captcha !== '10') {
      errs.captcha = "Verification fail: what is 6 + 4?";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending || !handleValidate()) return;
    setIsSending(true);
    setSubmitError('');
    try {
      await submitForm(`Website Contact – ${formData.department || "General"}`, formData);
      setIsSubmitted(true);
    } catch {
      setSubmitError(SUBMIT_ERROR_MESSAGE);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="pt-32 md:pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4 mt-4">Contact Us</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Reach out to our administrative offices, ask about fees, or plan a campus visit.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Coordinates */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="text-2xl font-display font-black text-slate-900 border-l-4 border-brand-red pl-3 mb-6">
              Get in Touch
            </h2>
            
            {/* Quick cards */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-50 text-brand-red rounded-xl border border-slate-100 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-1">Campus Address</h4>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {school.address.line1}<br />
                    {school.address.line2}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-50 text-brand-red rounded-xl border border-slate-100 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-1">Telephone Contacts</h4>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Landline: <a href={`tel:${school.phones.landline.tel}`} className="hover:text-brand-red">{school.phones.landline.display}</a><br />
                    Admission Enquiry: <a href={`tel:${school.phones.office.tel}`} className="hover:text-brand-red">{school.phones.office.display}</a><br />
                    WhatsApp: <a href={`https://wa.me/${school.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-brand-red">{school.whatsappDisplay}</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-50 text-brand-red rounded-xl border border-slate-100 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-1">Email</h4>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    <a href={`mailto:${school.email}`} className="hover:text-brand-red">{school.email}</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-50 text-brand-red rounded-xl border border-slate-100 shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-1">Follow Us</h4>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    <a href={school.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-brand-red">Facebook</a>
                    {' · '}
                    <a href={school.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-brand-red">Instagram</a>
                    {' · '}
                    <a href={school.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-brand-red">YouTube</a>
                    <br />
                    <a href={school.socials.podarPrepFacebook} target="_blank" rel="noopener noreferrer" className="hover:text-brand-red">Podar Prep Lakhala (Facebook)</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Counseler Bio Card */}
            <div className="bg-brand-blue/5 border border-brand-blue/10 p-6 rounded-2xl flex items-center space-x-4">
              <div className="w-12 h-12 bg-brand-blue rounded-xl flex items-center justify-center text-white shrink-0">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-slate-900">Admissions Office</h4>
                <p className="text-xs text-slate-500 font-semibold mb-1">CBSE Aff. No. {school.affiliationNo} · School Code {school.schoolCode}</p>
                <a href={`tel:${school.phones.office.tel}`} className="text-[11px] text-brand-blue font-bold">Call directly: {school.phones.office.display}</a>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xl">
              <h3 className="text-xl font-display font-black text-slate-900 mb-2">Send an Inquiry Message</h3>
              <p className="text-slate-500 text-xs mb-6">
                Choose target department to filter query delivery routing.
              </p>

              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h4 className="font-display font-bold text-slate-900 text-lg mb-2">Message Dispatched!</h4>
                  <p className="text-slate-500 text-xs leading-relaxed max-w-sm mx-auto">
                    Thank you, <strong>{formData.name}</strong>. Your message regarding <strong>{formData.department}</strong> has been logged. Our office clerk will revert within 24 working hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', mobile: '', department: '', message: '', captcha: '' });
                    }}
                    className="bg-brand-blue hover:bg-brand-blue/90 text-white font-bold text-xs py-2.5 px-6 rounded-lg transition-colors cursor-pointer mt-4"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Full Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                        placeholder="e.g. Sudhir Patil"
                      />
                      {errors.name && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.name}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        value={formData.mobile}
                        onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                        placeholder="10-digit number"
                      />
                      {errors.mobile && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.mobile}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Email Address *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                        placeholder="name@domain.com"
                      />
                      {errors.email && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.email}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Target Department *</label>
                      <select
                        value={formData.department}
                        onChange={e => setFormData({ ...formData, department: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                      >
                        <option value="">Select Department</option>
                        <option value="General Admission Inquiry">General Admission Inquiry</option>
                        <option value="Fee Details / Invoicing">Fee Details / Invoicing</option>
                        <option value="Transport Coverage Verify">Transport Coverage Verify</option>
                        <option value="Career/Recruitment Desk">Career/Recruitment Desk</option>
                      </select>
                      {errors.department && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.department}</span>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Your Message *</label>
                    <textarea
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white h-24 resize-none"
                      placeholder="Write your questions or queries here..."
                    />
                    {errors.message && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.message}</span>}
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Anti-spam: What is 6 + 4? *</label>
                    <input
                      type="number"
                      value={formData.captcha}
                      onChange={e => setFormData({ ...formData, captcha: e.target.value })}
                      placeholder="Answer"
                      className="w-20 bg-white border border-slate-200 rounded-lg px-3 py-1 text-xs text-slate-900 focus:outline-none focus:border-brand-blue"
                    />
                    {errors.captcha && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.captcha}</span>}
                  </div>

                  {submitError && (
                    <p className="text-xs text-brand-red font-bold flex items-center" role="alert">
                      <AlertCircle className="w-4 h-4 mr-1.5 shrink-0" />{submitError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-gradient-to-r from-brand-red to-rose-600 hover:from-brand-red hover:to-rose-600 text-white font-bold py-3.5 rounded-xl shadow-md transition-all text-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSending ? 'Sending…' : 'Dispatch Message'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Google Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8" aria-labelledby="google-reviews-heading">
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-slate-50 text-brand-gold rounded-xl border border-slate-100 shrink-0">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <h3 id="google-reviews-heading" className="text-xl font-display font-black text-slate-900 mb-1">Google Reviews</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                See what parents say about our school, or share your own experience on Google.
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={school.google.listingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blue/90 text-white text-sm font-bold px-6 py-3 rounded-xl transition-colors"
            >
              Read our reviews on Google
              <ArrowUpRight className="w-4 h-4" />
            </a>
            {school.google.writeReviewUrl && (
              <a
                href={school.google.writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 hover:text-brand-red hover:border-brand-red/40 text-sm font-bold px-6 py-3 rounded-xl transition-colors"
              >
                <PenLine className="w-4 h-4" />
                Write a review
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Map Segment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h3 className="text-xl font-display font-black text-slate-900 mb-6">Interactive Campus Map Location</h3>
        <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden p-3 shadow-md h-96 relative">
          <iframe
            src={school.mapEmbed}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            title="Map: The World School, Washim"
            className="rounded-2xl"
          ></iframe>
        </div>
      </section>

    </div>
  );
};

export default Contact;
