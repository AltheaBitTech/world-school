import { useState } from 'react';
import { Bus, CheckCircle, AlertCircle } from 'lucide-react';
import { submitForm, SUBMIT_ERROR_MESSAGE } from '../lib/submitForm';

const Transport = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    mobile: '',
    grade: '',
    pickupLocation: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const routes = [
    { id: "R1", name: "Washim Town Route", path: "Lakhala Road ➜ Shivaji Chowk ➜ Civil Lines ➜ Bypass Crossing", timing: "07:15 AM / 02:40 PM" },
    { id: "R2", name: "Akola Road Route", path: "Pundlik Nagar ➜ Ambika Garden ➜ Devpeth ➜ School Campus", timing: "07:05 AM / 02:50 PM" },
    { id: "R3", name: "Pusad Road Route", path: "Karanje Nagar ➜ Civil Hospital Road ➜ Risod Naka ➜ Campus", timing: "07:10 AM / 02:45 PM" },
    { id: "R4", name: "Hingoli Road Route", path: "Savitri Phule Colony ➜ Degav Crossing ➜ Town Square ➜ Campus", timing: "07:00 AM / 02:55 PM" }
  ];

  const regulations = [
    { title: "24/7 GPS Tracking", desc: "Our transport division monitors active buses using real-time global navigation systems. Parents get coordinates tracking feeds." },
    { title: "Lady Attendant Support", desc: "Every single school bus contains a verified female attendant to assist students with entry, seating, and exit hangovers." },
    { title: "CCTV Camera Coverage", desc: "Equipped with internal CCTV configurations recording student conduct, safety buffers, and speeds." },
    { title: "Speed Governors", desc: "Engines are limited to a speed cap of 40 km/h under CBSE school transit mandates." }
  ];

  const handleValidate = () => {
    const temp: Record<string, string> = {};
    if (!formData.parentName.trim()) temp.parentName = "Name is required.";
    
    const mobRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile) {
      temp.mobile = "Mobile number is required.";
    } else if (!mobRegex.test(formData.mobile)) {
      temp.mobile = "Invalid 10-digit number.";
    }
    
    if (!formData.grade) temp.grade = "Grade is required.";
    if (!formData.pickupLocation.trim()) temp.pickupLocation = "Pickup point is required.";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending || !handleValidate()) return;
    setIsSending(true);
    setSubmitError('');
    try {
      await submitForm(`Transport Inquiry – ${formData.pickupLocation}`, formData);
      setIsSubmitted(true);
    } catch {
      setSubmitError(SUBMIT_ERROR_MESSAGE);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display  mt-4">School Transportation</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Exploring safety parameters, detailed pickup routes, timings, and transportation inquiry feeds.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Safety Guidelines & Route Grid */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Safety details */}
            <div>
              <h2 className="text-2xl font-display font-black text-slate-900 border-l-4 border-brand-red pl-3 mb-6">
                Transit Safety Mandates
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {regulations.map((reg, idx) => (
                  <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
                    <h3 className="font-display font-bold text-base text-slate-900 mb-2">{reg.title}</h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{reg.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Route Tables */}
            <div>
              <h2 className="text-2xl font-display font-black text-slate-900 border-l-4 border-brand-red pl-3 mb-6">
                Active School Bus Routes
              </h2>
              <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-500">
                    <thead className="text-xs text-slate-700 bg-slate-50 uppercase font-bold">
                      <tr>
                        <th className="px-6 py-4">Route ID</th>
                        <th className="px-6 py-4">Route Name</th>
                        <th className="px-6 py-4">Coverage Points</th>
                        <th className="px-6 py-4">Schedules</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs font-semibold text-slate-700">
                      {routes.map(r => (
                        <tr key={r.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 text-brand-red font-bold">{r.id}</td>
                          <td className="px-6 py-4 font-display font-bold">{r.name}</td>
                          <td className="px-6 py-4 leading-relaxed">{r.path}</td>
                          <td className="px-6 py-4 text-slate-500">{r.timing}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Transport Enquiry Form */}
          <div className="lg:col-span-4">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xl sticky top-24">
              <div className="flex items-center space-x-2 text-brand-blue mb-4">
                <Bus className="w-5 h-5 text-brand-red" />
                <h3 className="text-lg font-display font-black text-slate-900">Transport Inquiry</h3>
              </div>
              <p className="text-slate-500 text-xs mb-6 leading-relaxed">
                Check school bus feasibility for your pickup point. Fill fields below to verify route coverage.
              </p>

              {isSubmitted ? (
                <div className="text-center py-6">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">Inquiry Sent!</h4>
                  <p className="text-slate-500 text-xs leading-relaxed mb-4">
                    Our transportation controller will review your pick-up spot: <strong>{formData.pickupLocation}</strong> and confirm seat vacancy shortly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ parentName: '', mobile: '', grade: '', pickupLocation: '', notes: '' });
                    }}
                    className="bg-brand-blue text-white px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Parent Name *</label>
                    <input
                      type="text"
                      value={formData.parentName}
                      onChange={e => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                      placeholder="e.g. Anand Rathi"
                    />
                    {errors.parentName && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.parentName}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      value={formData.mobile}
                      onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                      placeholder="10-digit number"
                    />
                    {errors.mobile && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.mobile}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Student Grade *</label>
                    <select
                      value={formData.grade}
                      onChange={e => setFormData({ ...formData, grade: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                    >
                      <option value="">Select Grade</option>
                      <option value="Nursery">Nursery</option>
                      <option value="Primary (I-V)">Primary (I-V)</option>
                      <option value="Middle (VI-VIII)">Middle (VI-VIII)</option>
                      <option value="Secondary (IX-X)">Secondary (IX-X)</option>
                    </select>
                    {errors.grade && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.grade}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Area / Pickup Point *</label>
                    <input
                      type="text"
                      value={formData.pickupLocation}
                      onChange={e => setFormData({ ...formData, pickupLocation: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                      placeholder="e.g. Risod Naka bypass"
                    />
                    {errors.pickupLocation && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.pickupLocation}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Additional details</label>
                    <textarea
                      value={formData.notes}
                      onChange={e => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white h-16 resize-none"
                      placeholder="Special pick-up instructions..."
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs text-brand-red font-bold flex items-center" role="alert">
                      <AlertCircle className="w-4 h-4 mr-1.5 shrink-0" />{submitError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-gradient-to-r from-brand-red to-rose-600 hover:from-brand-red hover:to-rose-600 text-white font-bold py-3 rounded-xl shadow-md transition-all text-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSending ? 'Sending…' : 'Check Route coverage'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Transport;
