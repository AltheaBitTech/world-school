import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  Plus,
  Trash2,
  User,
  School,
  Users,
  Mail,
} from 'lucide-react';
import { submitForm, SUBMIT_ERROR_MESSAGE } from '../lib/submitForm';

// Online version of the school's paper "Student Admission Form" (public/AdmissionForm.pdf).

const CLASSES = [
  'Playgroup', 'Jr. KG', 'Sr. KG',
  'Grade I', 'Grade II', 'Grade III', 'Grade IV', 'Grade V',
  'Grade VI', 'Grade VII', 'Grade VIII', 'Grade IX', 'Grade X',
];
const GENDERS = ['Male', 'Female', 'Other'];
const CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'Other'];
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', "Don't know"];
const INCOME_RANGES = [
  'Below ₹2.5 Lakh', '₹2.5 – 5 Lakh', '₹5 – 10 Lakh', '₹10 – 20 Lakh', 'Above ₹20 Lakh', 'Prefer not to say',
];

// Academic year runs June–March: from June onwards, offer next year too.
const academicYears = (() => {
  const now = new Date();
  const start = now.getMonth() >= 5 ? now.getFullYear() : now.getFullYear() - 1;
  const fmt = (y: number) => `${y}-${String((y + 1) % 100).padStart(2, '0')}`;
  return [fmt(start), fmt(start + 1)];
})();

interface PrevSchool { name: string; fromClass: string; toClass: string; syllabus: string }
interface Sibling { name: string; age: string; presentClass: string; school: string }
interface Parent { name: string; profession: string; income: string; qualification: string }
interface Contact { email: string; address: string; pin: string; mobile: string }

const emptySchool = (): PrevSchool => ({ name: '', fromClass: '', toClass: '', syllabus: '' });
const emptySibling = (): Sibling => ({ name: '', age: '', presentClass: '', school: '' });
const emptyParent = (): Parent => ({ name: '', profession: '', income: '', qualification: '' });
const emptyContact = (): Contact => ({ email: '', address: '', pin: '', mobile: '' });

const initialChild = {
  classApplied: '',
  academicYear: academicYears[0],
  firstName: '',
  middleName: '',
  lastName: '',
  dob: '',
  gender: '',
  motherTongue: '',
  religion: '',
  caste: '',
  category: '',
  bloodGroup: '',
  disability: '',
  nationality: 'Indian',
  placeOfBirth: '',
  state: 'Maharashtra',
  aadhaar: '',
  promotionDate: '',
};

const STEPS = [
  { title: 'Child Details', icon: User },
  { title: 'Previous School', icon: School },
  { title: 'Parents', icon: Users },
  { title: 'Contact & Declaration', icon: Mail },
];

const DECLARATION = [
  'I understand that the acceptance of this registration form and school fee does not put the school under any obligation to admit my child / ward, and that the registration fee is non-refundable.',
  'I note that my child / ward will be permitted to take the entrance test for the class desired by me, provided he / she is eligible for it on the basis of his / her class of study in his / her previous school and his / her age.',
  'I understand that if any of the information furnished in this form is found to be false, my child / ward will not be offered admission, and will be removed from school if already admitted.',
  'If my son / daughter / ward is admitted, I covenant with the school that my child / ward will attend The World School, Washim regularly and will observe and comply with all the school rules and regulations in force from time to time, and I shall pay to the school regularly and promptly, and whenever called upon to do so, all the fees and other costs as prescribed.',
];

const MOBILE_RE = /^[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PIN_RE = /^\d{6}$/;
const AADHAAR_RE = /^\d{12}$/;

const computeAge = (dob: string): string => {
  if (!dob) return '';
  const birth = new Date(dob);
  if (isNaN(birth.getTime())) return '';
  const now = new Date();
  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  if (now.getDate() < birth.getDate()) months -= 1;
  if (months < 0) { years -= 1; months += 12; }
  if (years < 0) return '';
  return `${years} yr${years === 1 ? '' : 's'} ${months} mo`;
};

// ---- Small presentational helpers --------------------------------------------------

const inputCls = (err?: string) =>
  `w-full bg-slate-50 border rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-brand-blue focus:bg-white ${
    err ? 'border-brand-red' : 'border-slate-200'
  }`;

const Field = ({ label, required, error, children, className = '' }: {
  label: string; required?: boolean; error?: string; children: React.ReactNode; className?: string;
}) => (
  <div className={className}>
    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
      {label}{required && ' *'}
    </label>
    {children}
    {error && (
      <span className="text-[11px] text-brand-red font-bold flex items-center mt-1">
        <AlertCircle className="w-3.5 h-3.5 mr-1 shrink-0" />{error}
      </span>
    )}
  </div>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h4 className="font-display font-bold text-base text-brand-blue border-b border-slate-100 pb-2 mb-4 mt-2">{children}</h4>
);

// ---- Component -----------------------------------------------------------------------

const AdmissionForm = () => {
  const [step, setStep] = useState(0);
  const [child, setChild] = useState(initialChild);
  const [schools, setSchools] = useState<PrevSchool[]>([emptySchool()]);
  const [udise, setUdise] = useState('');
  const [achievements, setAchievements] = useState('');
  const [siblings, setSiblings] = useState<Sibling[]>([]);
  const [medical, setMedical] = useState('');
  const [father, setFather] = useState<Parent>(emptyParent());
  const [mother, setMother] = useState<Parent>(emptyParent());
  const [residential, setResidential] = useState<Contact>(emptyContact());
  const [office, setOffice] = useState<Contact>(emptyContact());
  const [forEntranceTest, setForEntranceTest] = useState(false);
  const [forAdmission, setForAdmission] = useState(true);
  const [agreed, setAgreed] = useState(false);
  const [captchaInput, setCaptchaInput] = useState('');
  const [captcha, setCaptcha] = useState({ a: 0, b: 0 });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const newCaptcha = () => setCaptcha({ a: Math.floor(Math.random() * 9) + 1, b: Math.floor(Math.random() * 8) + 1 });
  useEffect(() => { newCaptcha(); }, []);

  const age = computeAge(child.dob);
  const childName = [child.firstName, child.middleName, child.lastName].map((s) => s.trim()).filter(Boolean).join(' ');

  const setC = (k: keyof typeof initialChild) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setChild({ ...child, [k]: e.target.value });
      if (errors[k]) setErrors({ ...errors, [k]: '' });
    };

  const updateRow = <T,>(rows: T[], setRows: (r: T[]) => void, idx: number, key: keyof T, value: string) =>
    setRows(rows.map((r, i) => (i === idx ? { ...r, [key]: value } : r)));

  // ---- Validation per step ----
  const validateStep = (s: number): boolean => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!child.classApplied) e.classApplied = 'Please select a class.';
      if (!child.academicYear) e.academicYear = 'Please select the academic year.';
      if (!child.firstName.trim()) e.firstName = 'First name is required.';
      if (!child.lastName.trim()) e.lastName = 'Last name is required.';
      if (!child.dob) e.dob = 'Date of birth is required.';
      else if (!age) e.dob = 'Please enter a valid date of birth.';
      if (!child.gender) e.gender = 'Please select gender.';
      if (child.aadhaar && !AADHAAR_RE.test(child.aadhaar.replace(/\s/g, ''))) e.aadhaar = 'Aadhaar number must be 12 digits.';
    }
    if (s === 2) {
      if (!father.name.trim() && !mother.name.trim()) e.parentName = "Please enter the father's or mother's name.";
    }
    if (s === 3) {
      if (!residential.mobile) e.resMobile = 'Mobile number is required.';
      else if (!MOBILE_RE.test(residential.mobile)) e.resMobile = 'Enter a valid 10-digit mobile number.';
      if (office.mobile && !MOBILE_RE.test(office.mobile)) e.offMobile = 'Enter a valid 10-digit mobile number.';
      if (residential.email && !EMAIL_RE.test(residential.email)) e.resEmail = 'Enter a valid email address.';
      if (office.email && !EMAIL_RE.test(office.email)) e.offEmail = 'Enter a valid email address.';
      if (residential.pin && !PIN_RE.test(residential.pin)) e.resPin = 'PIN code must be 6 digits.';
      if (office.pin && !PIN_RE.test(office.pin)) e.offPin = 'PIN code must be 6 digits.';
      if (!forEntranceTest && !forAdmission) e.regType = 'Please choose at least one option.';
      if (!agreed) e.agreed = 'Please accept the declaration.';
      if (!captchaInput) e.captcha = 'Please solve the math challenge.';
      else if (parseInt(captchaInput, 10) !== captcha.a + captcha.b) e.captcha = `Incorrect answer. What is ${captcha.a} + ${captcha.b}?`;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const scrollToForm = () => document.getElementById('admission-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const next = () => {
    if (!validateStep(step)) return;
    setStep(step + 1);
    scrollToForm();
  };
  const back = () => {
    setErrors({});
    setStep(step - 1);
    scrollToForm();
  };

  // ---- Submission ----
  const buildPayload = (): Record<string, string> => {
    const p: Record<string, string> = {
      'Class Applied For': child.classApplied,
      'Academic Year': child.academicYear,
      'Child – Full Name': childName,
      'Child – Date of Birth': child.dob,
      'Child – Age': age,
      'Child – Gender': child.gender,
      'Child – Mother Tongue': child.motherTongue,
      'Child – Religion': child.religion,
      'Child – Caste': child.caste,
      'Child – Category': child.category,
      'Child – Blood Group': child.bloodGroup,
      'Child – Physical Disability': child.disability,
      'Child – Nationality': child.nationality,
      'Child – Place of Birth': child.placeOfBirth,
      'Child – State': child.state,
      'Child – Aadhaar No.': child.aadhaar,
      'Child – Date of Promotion': child.promotionDate,
    };
    schools.forEach((s, i) => {
      const n = `Previous School ${i + 1}`;
      p[`${n} – Name & Address`] = s.name;
      p[`${n} – From Class`] = s.fromClass;
      p[`${n} – To Class`] = s.toClass;
      p[`${n} – Syllabus`] = s.syllabus;
    });
    p['U-DISE Code'] = udise;
    p['Achievements in Previous Schools'] = achievements;
    siblings.forEach((s, i) => {
      const n = `Sibling ${i + 1}`;
      p[`${n} – Name`] = s.name;
      p[`${n} – Age`] = s.age;
      p[`${n} – Present Class`] = s.presentClass;
      p[`${n} – School/College`] = s.school;
    });
    p['Medical History'] = medical;
    ([['Father', father], ['Mother', mother]] as const).forEach(([who, x]) => {
      p[`${who} – Name`] = x.name;
      p[`${who} – Profession`] = x.profession;
      p[`${who} – Annual Income`] = x.income;
      p[`${who} – Qualification`] = x.qualification;
    });
    // Web3Forms uses the "email" key as the reply-to address.
    p.email = residential.email;
    p['Residential – Address'] = residential.address;
    p['Residential – PIN Code'] = residential.pin;
    p['Residential – Mobile'] = residential.mobile;
    p['Office – Email'] = office.email;
    p['Office – Address'] = office.address;
    p['Office – PIN Code'] = office.pin;
    p['Office – Mobile'] = office.mobile;
    p['Registration For'] = [forEntranceTest && 'Entrance test', forAdmission && 'Admission'].filter(Boolean).join(', ');
    p['Declaration Accepted'] = agreed ? 'Yes' : 'No';
    return p;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < STEPS.length - 1) { next(); return; }
    if (isSending || !validateStep(step)) return;
    setIsSending(true);
    setSubmitError('');
    try {
      await submitForm(`Admission Form – ${childName}, ${child.classApplied} (${child.academicYear})`, buildPayload());
      setIsSubmitted(true);
      scrollToForm();
    } catch {
      setSubmitError(SUBMIT_ERROR_MESSAGE);
    } finally {
      setIsSending(false);
    }
  };

  const reset = () => {
    setStep(0);
    setChild(initialChild);
    setSchools([emptySchool()]);
    setUdise('');
    setAchievements('');
    setSiblings([]);
    setMedical('');
    setFather(emptyParent());
    setMother(emptyParent());
    setResidential(emptyContact());
    setOffice(emptyContact());
    setForEntranceTest(false);
    setForAdmission(true);
    setAgreed(false);
    setCaptchaInput('');
    setErrors({});
    setSubmitError('');
    setIsSubmitted(false);
    newCaptcha();
  };

  // ---- Render ----
  if (isSubmitted) {
    return (
      <div className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 shadow-xl text-center space-y-5">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-display font-black text-slate-900">Admission Form Submitted</h3>
        <p className="text-slate-600 text-sm leading-relaxed max-w-lg mx-auto">
          Thank you. We have received the admission form for <strong>{childName}</strong> ({child.classApplied}, {child.academicYear}).
          Our admissions office will call you on <strong className="text-brand-blue">{residential.mobile}</strong>.
        </p>
        <p className="text-slate-500 text-xs max-w-lg mx-auto">
          When you visit the school, please bring passport-size photographs of the child and the documents listed in the checklist above.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <a
            href="/AdmissionForm.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs py-2.5 px-5 rounded-lg"
          >
            <Download className="w-4 h-4" /> Download Printable Form
          </a>
          <button
            onClick={reset}
            className="bg-brand-blue hover:bg-brand-blue/90 text-white font-bold text-xs py-2.5 px-6 rounded-lg transition-colors cursor-pointer"
          >
            Submit Another Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-xl">
      {/* Progress */}
      <ol className="grid grid-cols-4 gap-2 mb-8">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const state = i < step ? 'done' : i === step ? 'current' : 'todo';
          return (
            <li key={s.title} className="flex flex-col items-center text-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                  state === 'done'
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : state === 'current'
                      ? 'bg-brand-red border-brand-red text-white'
                      : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                {state === 'done' ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
              </div>
              <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider ${state === 'current' ? 'text-slate-900' : 'text-slate-400'}`}>
                {s.title}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="h-1.5 bg-slate-100 rounded-full mb-8 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-brand-red to-rose-500"
          animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          {step === 0 && (
            <>
              <SectionTitle>General Information</SectionTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Class Applied For" required error={errors.classApplied}>
                  <select value={child.classApplied} onChange={setC('classApplied')} className={inputCls(errors.classApplied)}>
                    <option value="">Select class</option>
                    {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Academic Year" required error={errors.academicYear}>
                  <select value={child.academicYear} onChange={setC('academicYear')} className={inputCls(errors.academicYear)}>
                    {academicYears.map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                </Field>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field label="Child's First Name" required error={errors.firstName}>
                  <input value={child.firstName} onChange={setC('firstName')} className={inputCls(errors.firstName)} />
                </Field>
                <Field label="Middle Name">
                  <input value={child.middleName} onChange={setC('middleName')} className={inputCls()} />
                </Field>
                <Field label="Last Name" required error={errors.lastName}>
                  <input value={child.lastName} onChange={setC('lastName')} className={inputCls(errors.lastName)} />
                </Field>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field label="Date of Birth" required error={errors.dob}>
                  <input type="date" value={child.dob} max={new Date().toISOString().slice(0, 10)} onChange={setC('dob')} className={inputCls(errors.dob)} />
                </Field>
                <Field label="Age">
                  <input value={age} readOnly placeholder="Calculated from date of birth" className={`${inputCls()} bg-slate-100 text-slate-600`} />
                </Field>
                <Field label="Gender" required error={errors.gender}>
                  <select value={child.gender} onChange={setC('gender')} className={inputCls(errors.gender)}>
                    <option value="">Select</option>
                    {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </Field>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field label="Mother Tongue">
                  <input value={child.motherTongue} onChange={setC('motherTongue')} className={inputCls()} />
                </Field>
                <Field label="Religion">
                  <input value={child.religion} onChange={setC('religion')} className={inputCls()} />
                </Field>
                <Field label="Caste">
                  <input value={child.caste} onChange={setC('caste')} className={inputCls()} />
                </Field>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Category">
                  <select value={child.category} onChange={setC('category')} className={inputCls()}>
                    <option value="">Select</option>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Blood Group">
                  <select value={child.bloodGroup} onChange={setC('bloodGroup')} className={inputCls()}>
                    <option value="">Select</option>
                    {BLOOD_GROUPS.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="Physical Disability (if any)">
                <textarea value={child.disability} onChange={setC('disability')} rows={2} className={`${inputCls()} resize-none`} />
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field label="Nationality">
                  <input value={child.nationality} onChange={setC('nationality')} className={inputCls()} />
                </Field>
                <Field label="Place of Birth">
                  <input value={child.placeOfBirth} onChange={setC('placeOfBirth')} className={inputCls()} />
                </Field>
                <Field label="State">
                  <input value={child.state} onChange={setC('state')} className={inputCls()} />
                </Field>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Aadhaar Card No." error={errors.aadhaar}>
                  <input inputMode="numeric" maxLength={14} value={child.aadhaar} onChange={setC('aadhaar')} placeholder="12-digit number" className={inputCls(errors.aadhaar)} />
                </Field>
                <Field label="Date of Promotion">
                  <input type="date" value={child.promotionDate} onChange={setC('promotionDate')} className={inputCls()} />
                </Field>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <SectionTitle>Details of School Attended</SectionTitle>
              <p className="text-xs text-slate-500 -mt-2">Leave blank if your child is joining school for the first time.</p>
              {schools.map((s, i) => (
                <div key={i} className="bg-slate-50/60 border border-slate-100 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">School {i + 1}</span>
                    {schools.length > 1 && (
                      <button type="button" onClick={() => setSchools(schools.filter((_, j) => j !== i))} className="text-slate-400 hover:text-brand-red" aria-label={`Remove school ${i + 1}`}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <Field label="Name & Address of School">
                    <input value={s.name} onChange={(e) => updateRow(schools, setSchools, i, 'name', e.target.value)} className={inputCls()} />
                  </Field>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Field label="From Class">
                      <input value={s.fromClass} onChange={(e) => updateRow(schools, setSchools, i, 'fromClass', e.target.value)} className={inputCls()} />
                    </Field>
                    <Field label="To Class">
                      <input value={s.toClass} onChange={(e) => updateRow(schools, setSchools, i, 'toClass', e.target.value)} className={inputCls()} />
                    </Field>
                    <Field label="Syllabus / Board">
                      <input value={s.syllabus} onChange={(e) => updateRow(schools, setSchools, i, 'syllabus', e.target.value)} placeholder="e.g. CBSE, State Board" className={inputCls()} />
                    </Field>
                  </div>
                </div>
              ))}
              {schools.length < 3 && (
                <button type="button" onClick={() => setSchools([...schools, emptySchool()])} className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-blue-800">
                  <Plus className="w-4 h-4" /> Add another school
                </button>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field label="U-DISE Code" className="sm:col-span-1">
                  <input value={udise} onChange={(e) => setUdise(e.target.value)} className={inputCls()} />
                </Field>
                <Field label="Achievements in Previous Schools (if any)" className="sm:col-span-2">
                  <textarea value={achievements} onChange={(e) => setAchievements(e.target.value)} rows={2} className={`${inputCls()} resize-none`} />
                </Field>
              </div>

              <SectionTitle>Details of Other Siblings</SectionTitle>
              {siblings.length === 0 && <p className="text-xs text-slate-500 -mt-2">Add the child's brothers or sisters, if any.</p>}
              {siblings.map((s, i) => (
                <div key={i} className="bg-slate-50/60 border border-slate-100 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Sibling {i + 1}</span>
                    <button type="button" onClick={() => setSiblings(siblings.filter((_, j) => j !== i))} className="text-slate-400 hover:text-brand-red" aria-label={`Remove sibling ${i + 1}`}>
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <Field label="Name" className="sm:col-span-2">
                      <input value={s.name} onChange={(e) => updateRow(siblings, setSiblings, i, 'name', e.target.value)} className={inputCls()} />
                    </Field>
                    <Field label="Age">
                      <input inputMode="numeric" value={s.age} onChange={(e) => updateRow(siblings, setSiblings, i, 'age', e.target.value)} className={inputCls()} />
                    </Field>
                    <Field label="Present Class">
                      <input value={s.presentClass} onChange={(e) => updateRow(siblings, setSiblings, i, 'presentClass', e.target.value)} className={inputCls()} />
                    </Field>
                  </div>
                  <Field label="School / College Being Attended">
                    <input value={s.school} onChange={(e) => updateRow(siblings, setSiblings, i, 'school', e.target.value)} className={inputCls()} />
                  </Field>
                </div>
              ))}
              {siblings.length < 2 && (
                <button type="button" onClick={() => setSiblings([...siblings, emptySibling()])} className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-blue-800">
                  <Plus className="w-4 h-4" /> Add sibling
                </button>
              )}

              <SectionTitle>Medical History</SectionTitle>
              <textarea
                value={medical}
                onChange={(e) => setMedical(e.target.value)}
                rows={3}
                placeholder="Allergies, chronic conditions, medication or anything the school should know"
                className={`${inputCls()} resize-none`}
              />
            </>
          )}

          {step === 2 && (
            <>
              {errors.parentName && (
                <p className="text-xs text-brand-red font-bold flex items-center" role="alert">
                  <AlertCircle className="w-4 h-4 mr-1.5 shrink-0" />{errors.parentName}
                </p>
              )}
              {([['Father Details', father, setFather], ['Mother Details', mother, setMother]] as const).map(([title, p, setP]) => (
                <div key={title} className="space-y-4">
                  <SectionTitle>{title}</SectionTitle>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Name">
                      <input
                        value={p.name}
                        onChange={(e) => { setP({ ...p, name: e.target.value }); if (errors.parentName) setErrors({ ...errors, parentName: '' }); }}
                        className={inputCls(errors.parentName)}
                      />
                    </Field>
                    <Field label="Qualification">
                      <input value={p.qualification} onChange={(e) => setP({ ...p, qualification: e.target.value })} className={inputCls()} />
                    </Field>
                    <Field label="Profession">
                      <input value={p.profession} onChange={(e) => setP({ ...p, profession: e.target.value })} className={inputCls()} />
                    </Field>
                    <Field label="Annual Income">
                      <select value={p.income} onChange={(e) => setP({ ...p, income: e.target.value })} className={inputCls()}>
                        <option value="">Select</option>
                        {INCOME_RANGES.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </Field>
                  </div>
                </div>
              ))}
            </>
          )}

          {step === 3 && (
            <>
              <SectionTitle>Communication Details</SectionTitle>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {([
                  ['Residential', residential, setResidential, 'res', true],
                  ['Office', office, setOffice, 'off', false],
                ] as const).map(([title, c, setCt, pre, required]) => (
                  <div key={title} className="bg-slate-50/60 border border-slate-100 rounded-xl p-4 space-y-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{title}</span>
                    <Field label="Mobile Number" required={required} error={errors[`${pre}Mobile`]}>
                      <input type="tel" inputMode="numeric" maxLength={10} value={c.mobile} onChange={(e) => setCt({ ...c, mobile: e.target.value.replace(/\D/g, '') })} placeholder="10-digit mobile" className={inputCls(errors[`${pre}Mobile`])} />
                    </Field>
                    <Field label="Email ID" error={errors[`${pre}Email`]}>
                      <input type="email" value={c.email} onChange={(e) => setCt({ ...c, email: e.target.value })} className={inputCls(errors[`${pre}Email`])} />
                    </Field>
                    <Field label="Address">
                      <textarea value={c.address} onChange={(e) => setCt({ ...c, address: e.target.value })} rows={3} className={`${inputCls()} resize-none`} />
                    </Field>
                    <Field label="PIN Code" error={errors[`${pre}Pin`]}>
                      <input inputMode="numeric" maxLength={6} value={c.pin} onChange={(e) => setCt({ ...c, pin: e.target.value.replace(/\D/g, '') })} className={inputCls(errors[`${pre}Pin`])} />
                    </Field>
                  </div>
                ))}
              </div>

              <SectionTitle>Declaration</SectionTitle>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-slate-700">I request that my child / ward be registered:</p>
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input type="checkbox" checked={forEntranceTest} onChange={(e) => setForEntranceTest(e.target.checked)} className="w-4 h-4 accent-brand-red" />
                  To take the entrance test for admission in The World School, Washim.
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input type="checkbox" checked={forAdmission} onChange={(e) => setForAdmission(e.target.checked)} className="w-4 h-4 accent-brand-red" />
                  For admission to The World School, Washim.
                </label>
                {errors.regType && (
                  <span className="text-[11px] text-brand-red font-bold flex items-center"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.regType}</span>
                )}
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-xs text-slate-600 leading-relaxed space-y-2 max-h-48 overflow-y-auto">
                {DECLARATION.map((d, i) => <p key={i}>{d}</p>)}
              </div>
              <label className="flex items-start gap-2 text-sm text-slate-800 font-semibold cursor-pointer">
                <input type="checkbox" checked={agreed} onChange={(e) => { setAgreed(e.target.checked); if (errors.agreed) setErrors({ ...errors, agreed: '' }); }} className="w-4 h-4 mt-0.5 accent-brand-red" />
                I have read and agree to the declaration above.
              </label>
              {errors.agreed && (
                <span className="text-[11px] text-brand-red font-bold flex items-center"><AlertCircle className="w-3.5 h-3.5 mr-1" />{errors.agreed}</span>
              )}

              <Field label={`Security check: what is ${captcha.a} + ${captcha.b}?`} required error={errors.captcha} className="max-w-xs">
                <input inputMode="numeric" value={captchaInput} onChange={(e) => setCaptchaInput(e.target.value)} className={inputCls(errors.captcha)} />
              </Field>

              {submitError && (
                <p className="text-xs text-brand-red font-bold flex items-center" role="alert">
                  <AlertCircle className="w-4 h-4 mr-1.5 shrink-0" />{submitError}
                </p>
              )}
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3 mt-10 pt-6 border-t border-slate-100">
        {step > 0 ? (
          <button type="button" onClick={back} className="inline-flex items-center gap-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-sm py-3 px-5 rounded-xl cursor-pointer">
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
        ) : <span />}
        <span className="text-xs text-slate-400 font-semibold hidden sm:inline">Step {step + 1} of {STEPS.length}</span>
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={next} className="inline-flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blue/90 text-white font-bold text-sm py-3 px-6 rounded-xl cursor-pointer">
            Next <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={isSending}
            className="bg-gradient-to-r from-brand-red to-rose-600 text-white font-bold text-sm py-3 px-8 rounded-xl shadow-lg cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSending ? 'Submitting…' : 'Submit Admission Form'}
          </button>
        )}
      </div>
    </form>
  );
};

export default AdmissionForm;
