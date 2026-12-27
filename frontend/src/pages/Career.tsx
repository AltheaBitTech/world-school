import { useState } from 'react';
import { Briefcase, CheckCircle, AlertCircle } from 'lucide-react';
import { submitForm, SUBMIT_ERROR_MESSAGE } from '../lib/submitForm';

const Career = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    position: '',
    experience: '',
    pitch: '',
    captcha: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const openings = [
    {
      title: "Pre-Primary Teacher (Playgroup to Sr. KG)",
      dept: "Pre-Primary Section",
      qualification: "ECCEd / Montessori certified or Graduate with B.Ed. Excellent spoken English skills.",
      exp: "2 - 5 Years in reputed schools"
    },
    {
      title: "TGT / PGT Subject Teachers (Grade V to X)",
      dept: "Middle & Secondary Section",
      qualification: "Graduate / Post-Graduate in the subject with B.Ed. CTET qualified preferred. Experience with CBSE classes.",
      exp: "3 - 7 Years teaching board sections"
    },
    {
      title: "Primary Teacher (PRT, Grade I to IV)",
      dept: "Primary Section",
      qualification: "Graduate with B.Ed. / D.Ed. Good spoken English and a child-friendly approach.",
      exp: "1 - 5 Years in schools"
    }
  ];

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
      errs.mobile = "Please enter valid 10-digit number.";
    }

    if (!formData.position) errs.position = "Please select a target position.";
    if (!formData.experience) errs.experience = "Please select experience level.";

    if (formData.captcha !== '8') {
      errs.captcha = "Verification fail: what is 5 + 3?";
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
      await submitForm(`Job Application – ${formData.position}`, formData);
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
          <h1 className="text-4xl sm:text-5xl font-display  mb-4">Careers at School</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Join our expert faculty. We provide structured training models, competitive salaries, and standard teaching aids.
          </p>
        </div>
      </section>

      {/* Main Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Job Cards */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="text-2xl font-display font-black text-slate-900 border-l-4 border-brand-red pl-3 mb-6">
              Current Teaching & Administrative Vacancies
            </h2>
            
            {openings.map((op, idx) => (
              <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-between items-start flex-wrap gap-2 mb-4">
                  <h3 className="text-lg font-bold font-display text-brand-blue">{op.title}</h3>
                  <span className="text-[10px] font-bold uppercase bg-brand-blue/5 text-brand-blue px-3 py-1 rounded-full">
                    {op.dept}
                  </span>
                </div>
                
                <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <p><strong>Required Qualification:</strong> {op.qualification}</p>
                  <p><strong>Minimum Experience:</strong> {op.exp}</p>
                </div>
                
                <div className="border-t border-slate-50 pt-4 mt-6 text-xs text-slate-400 font-bold uppercase">
                  ✓ Full Time Position • Washim Campus
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Application Form */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xl sticky top-24">
              <div className="flex items-center space-x-2 text-brand-blue mb-4">
                <Briefcase className="w-5 h-5 text-brand-red" />
                <h3 className="text-lg font-display font-black text-slate-900">Online Application</h3>
              </div>
              <p className="text-slate-500 text-xs mb-6">
                Fill details below. Shortlisted resumes will be invited for interview and demo classes within 10 days.
              </p>

              {isSubmitted ? (
                <div className="text-center py-6">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">Application Submitted!</h4>
                  <p className="text-slate-500 text-xs leading-relaxed mb-4">
                    Thank you, <strong>{formData.name}</strong>. Your profile has been logged for: <strong>{formData.position}</strong>. Our human resource desk will connect via email.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', mobile: '', position: '', experience: '', pitch: '', captcha: '' });
                    }}
                    className="bg-brand-blue text-white px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    Apply for Another Role
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                      placeholder="e.g. Priyal Sharma"
                    />
                    {errors.name && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.name}</span>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Email *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                        placeholder="name@email.com"
                      />
                      {errors.email && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.email}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Mobile *</label>
                      <input
                        type="tel"
                        value={formData.mobile}
                        onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                        placeholder="10-digits"
                      />
                      {errors.mobile && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" />{errors.mobile}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Target Role *</label>
                      <select
                        value={formData.position}
                        onChange={e => setFormData({ ...formData, position: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                      >
                        <option value="">Select Role</option>
                        <option value="Pre-Primary Teacher">Pre-Primary Teacher</option>
                        <option value="Primary Teacher (PRT)">Primary Teacher (PRT)</option>
                        <option value="TGT / PGT Subject Teacher">TGT / PGT Subject Teacher</option>
                        <option value="Administrative Staff">Administrative Staff</option>
                      </select>
                      {errors.position && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.position}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Experience *</label>
                      <select
                        value={formData.experience}
                        onChange={e => setFormData({ ...formData, experience: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white"
                      >
                        <option value="">Select Exp</option>
                        <option value="Fresh Graduate">Fresh Graduate</option>
                        <option value="1 - 3 Years">1 - 3 Years</option>
                        <option value="3 - 5 Years">3 - 5 Years</option>
                        <option value="5+ Years">5+ Years</option>
                      </select>
                      {errors.experience && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.experience}</span>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Cover pitch (Brief bio)</label>
                    <textarea
                      value={formData.pitch}
                      onChange={e => setFormData({ ...formData, pitch: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white h-16 resize-none"
                      placeholder="Brief details about your pedagogical style..."
                    />
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Anti-spam: What is 5 + 3? *</label>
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
                    className="w-full bg-gradient-to-r from-brand-red to-rose-600 hover:from-brand-red hover:to-rose-600 text-white font-bold py-3 rounded-xl shadow-md transition-all text-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSending ? 'Sending…' : 'Submit Application'}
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

export default Career;
