import { useState, useEffect } from 'react';
import { ClipboardList, CheckCircle, AlertCircle } from 'lucide-react';
import { submitForm, SUBMIT_ERROR_MESSAGE } from '../lib/submitForm';

const Admissions = () => {
  // Form State
  const [formData, setFormData] = useState({
    parentName: '',
    studentName: '',
    mobile: '',
    email: '',
    grade: '',
    city: '',
    captchaInput: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState('');
  
  // Anti-spam Math Challenge
  const [captchaNum1, setCaptchaNum1] = useState(0);
  const [captchaNum2, setCaptchaNum2] = useState(0);

  const generateCaptcha = () => {
    setCaptchaNum1(Math.floor(Math.random() * 9) + 1);
    setCaptchaNum2(Math.floor(Math.random() * 8) + 1);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const steps = [
    { num: "01", title: "Fill Inquiry Form", desc: "Submit basic particulars online using our form below or write to our coordinator." },
    { num: "02", title: "School Counselling", desc: "Receive detailed inputs regarding facilities, transport slots, syllabus focus, and fees." },
    { num: "03", title: "Campus Visit", desc: "Guided walk-through around the robotics workspace, classrooms, labs, and play grounds." },
    { num: "04", title: "Entrance Assessment", desc: "Basic diagnostic aptitude worksheet (Grade III upwards) to understand skill baselines." },
    { num: "05", title: "Document Verification", desc: "Submit original certificates (birth card, TC, previous scorecards) to the registrar." },
    { num: "06", title: "Fee Payment", desc: "Deposit the admission registration charges and initial term fees to secure the desk." },
    { num: "07", title: "Admission Confirmation", desc: "Collect uniform coupons, textbook logs, diary sheets, and transport routing details." }
  ];

  const documents = [
    "Original Birth Certificate (Mandatory for Pre-primary & Grade I)",
    "Aadhaar Card copy of the Student and both Parents",
    "Previous Class Report Card / Progress Sheet (Grade II and above)",
    "Original Transfer Certificate (TC) signed by previous school head",
    "3 Passport-sized photographs of the Student and 2 of Parents",
    "Migration Certificate (if relocating from outside Maharashtra state boards)"
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.parentName.trim()) tempErrors.parentName = "Parent name is required.";
    if (!formData.studentName.trim()) tempErrors.studentName = "Student name is required.";
    
    // Mobile Validation (10 digits)
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile) {
      tempErrors.mobile = "Mobile number is required.";
    } else if (!mobileRegex.test(formData.mobile)) {
      tempErrors.mobile = "Please enter a valid 10-digit mobile number starting with 6-9.";
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address.";
    }

    if (!formData.grade) tempErrors.grade = "Please select a target grade.";
    if (!formData.city.trim()) tempErrors.city = "City is required.";

    // Captcha Validation
    const expectedAnswer = captchaNum1 + captchaNum2;
    if (!formData.captchaInput) {
      tempErrors.captchaInput = "Please solve the math challenge.";
    } else if (parseInt(formData.captchaInput) !== expectedAnswer) {
      tempErrors.captchaInput = `Incorrect answer. What is ${captchaNum1} + ${captchaNum2}?`;
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending || !validateForm()) return;
    setIsSending(true);
    setSubmitError('');
    try {
      await submitForm(`New Admission Inquiry – ${formData.studentName}, Grade ${formData.grade}`, formData);
      setIsSubmitted(true);
    } catch {
      setSubmitError(SUBMIT_ERROR_MESSAGE);
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setFormData({
      parentName: '',
      studentName: '',
      mobile: '',
      email: '',
      grade: '',
      city: '',
      captchaInput: ''
    });
    setErrors({});
    setIsSubmitted(false);
    generateCaptcha();
  };

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4 mt-4">School Admissions</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Understand the enrollment flow, review document requirements, and submit your admission inquiry directly.
          </p>
        </div>
      </section>

      {/* Content Columns */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Process & Required Docs */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Step-by-Step Flow */}
            <div>
              <h2 className="text-2xl font-display font-black text-slate-900 border-l-4 border-brand-red pl-3 mb-8">
                Admission Process
              </h2>
              <div className="relative border-l-2 border-slate-200 ml-3 pl-6 space-y-8">
                {steps.map((st, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[35px] top-0 w-6 h-6 rounded-full bg-white border-2 border-brand-red flex items-center justify-center text-[10px] font-black text-brand-red">
                      {idx + 1}
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900 mb-1">{st.title}</h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Required Documents checklist */}
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex items-center space-x-2 text-brand-blue mb-6">
                <ClipboardList className="w-6 h-6 text-brand-red" />
                <h3 className="text-xl font-display font-bold text-slate-900">Required Documents Checklist</h3>
              </div>
              <ul className="space-y-3.5">
                {documents.map((doc, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-600 font-medium">
                    <span className="text-brand-red shrink-0 font-bold mt-0.5">✔</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xl sticky top-24">
              <h3 className="text-xl font-display font-black text-slate-900 mb-2">Admission Inquiry Form</h3>
              <p className="text-slate-500 text-xs mb-6">
                Enter details below to generate an admission inquiry lead. Our counselor will revert shortly.
              </p>

              {isSubmitted ? (
                <div className="space-y-6 text-center py-8">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-display font-bold text-slate-900">Inquiry Received Successfully!</h4>
                  <p className="text-slate-600 text-sm leading-relaxed max-w-sm mx-auto">
                    Thank you for showing interest in The World School, Washim. Our admission counseling coordinator will contact you at <strong className="text-brand-blue">{formData.mobile}</strong> within 24 working hours.
                  </p>
                  <button
                    onClick={handleReset}
                    className="bg-brand-blue hover:bg-brand-blue/90 text-white font-bold text-xs py-2.5 px-6 rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Parent Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Parent Name *</label>
                    <input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleChange}
                      placeholder="e.g. Rakesh Kumar"
                      className={`w-full bg-slate-50 border rounded-lg px-4.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white transition-all ${
                        errors.parentName ? 'border-brand-red' : 'border-slate-200 focus:border-brand-blue'
                      }`}
                    />
                    {errors.parentName && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.parentName}</span>}
                  </div>

                  {/* Student Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Student Name *</label>
                    <input
                      type="text"
                      name="studentName"
                      value={formData.studentName}
                      onChange={handleChange}
                      placeholder="e.g. Kabir Kumar"
                      className={`w-full bg-slate-50 border rounded-lg px-4.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white transition-all ${
                        errors.studentName ? 'border-brand-red' : 'border-slate-200 focus:border-brand-blue'
                      }`}
                    />
                    {errors.studentName && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.studentName}</span>}
                  </div>

                  {/* Mobile & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="10-digit number"
                        className={`w-full bg-slate-50 border rounded-lg px-4.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white transition-all ${
                          errors.mobile ? 'border-brand-red' : 'border-slate-200 focus:border-brand-blue'
                        }`}
                      />
                      {errors.mobile && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.mobile}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@email.com"
                        className={`w-full bg-slate-50 border rounded-lg px-4.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white transition-all ${
                          errors.email ? 'border-brand-red' : 'border-slate-200 focus:border-brand-blue'
                        }`}
                      />
                      {errors.email && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.email}</span>}
                    </div>
                  </div>

                  {/* Target Grade & City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">Target Grade *</label>
                      <select
                        name="grade"
                        value={formData.grade}
                        onChange={handleChange}
                        className={`w-full bg-slate-50 border rounded-lg px-4.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white transition-all ${
                          errors.grade ? 'border-brand-red' : 'border-slate-200 focus:border-brand-blue'
                        }`}
                      >
                        <option value="">Select Grade</option>
                        <option value="Nursery">Nursery</option>
                        <option value="LKG">LKG</option>
                        <option value="UKG">UKG</option>
                        <option value="Grade I">Grade I</option>
                        <option value="Grade II">Grade II</option>
                        <option value="Grade III">Grade III</option>
                        <option value="Grade IV">Grade IV</option>
                        <option value="Grade V">Grade V</option>
                        <option value="Grade VI">Grade VI</option>
                        <option value="Grade VII">Grade VII</option>
                        <option value="Grade VIII">Grade VIII</option>
                        <option value="Grade IX">Grade IX</option>
                        <option value="Grade X">Grade X</option>
                      </select>
                      {errors.grade && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.grade}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">City / Location *</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="e.g. Washim"
                        className={`w-full bg-slate-50 border rounded-lg px-4.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white transition-all ${
                          errors.city ? 'border-brand-red' : 'border-slate-200 focus:border-brand-blue'
                        }`}
                      />
                      {errors.city && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.city}</span>}
                    </div>
                  </div>

                  {/* Math Captcha / Spam Protection */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mt-2">
                    <label className="block text-xs font-bold text-slate-505 uppercase tracking-wider mb-1">
                      Anti-Spam Verification *
                    </label>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-bold text-brand-blue">
                        What is {captchaNum1} + {captchaNum2}? =
                      </span>
                      <input
                        type="number"
                        name="captchaInput"
                        value={formData.captchaInput}
                        onChange={handleChange}
                        placeholder="Answer"
                        className={`w-24 bg-white border rounded-lg px-3 py-1.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-blue transition-all ${
                          errors.captchaInput ? 'border-brand-red' : 'border-slate-200'
                        }`}
                      />
                    </div>
                    {errors.captchaInput && <span className="text-[10px] text-brand-red font-bold flex items-center mt-1"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.captchaInput}</span>}
                  </div>

                  {submitError && (
                    <p className="text-xs text-brand-red font-bold flex items-center" role="alert">
                      <AlertCircle className="w-4 h-4 mr-1.5 shrink-0" />{submitError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-gradient-to-r from-brand-red to-rose-600 hover:from-brand-red hover:to-rose-600 text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-brand-red/10 active:scale-98 transition-all text-sm mt-4 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSending ? 'Sending…' : 'Submit Enrollment Inquiry'}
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

export default Admissions;
