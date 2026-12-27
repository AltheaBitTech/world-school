import { ClipboardList, IndianRupee, Download, ArrowDown } from 'lucide-react';
import { fees, feeYear, admissionFee } from '../data/school';
import AdmissionForm from '../components/AdmissionForm';

const Admissions = () => {
  const steps = [
    { num: "01", title: "Fill the Admission Form", desc: "Fill the admission form online below, or download the printable PDF and submit it at the school office." },
    { num: "02", title: "School Counselling", desc: "Receive detailed inputs regarding facilities, transport slots, syllabus focus, and fees." },
    { num: "03", title: "Campus Visit", desc: "Visit our campus and see the digital classrooms, labs, library and activity halls." },
    { num: "04", title: "Entrance Assessment", desc: "A simple interaction or assessment so we understand your child's learning level." },
    { num: "05", title: "Document Verification", desc: "Submit original certificates (birth card, TC, previous scorecards) to the registrar." },
    { num: "06", title: "Fee Payment", desc: "Pay the admission fee (new admissions only) and the first installment to confirm the seat." },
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

  const scrollToForm = () =>
    document.getElementById('admission-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="pt-32 md:pt-24 pb-16 bg-slate-50 min-h-screen">

      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4 mt-4">School Admissions</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Understand the admission process, review the fees and documents, and fill the admission form online.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-red to-rose-600 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg cursor-pointer"
            >
              Apply Online <ArrowDown className="w-4 h-4" />
            </button>
            <a
              href="/AdmissionForm.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-white text-sm font-semibold"
            >
              <Download className="w-4 h-4" /> Prefer paper? Download the form (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Process & Documents */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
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
          </div>
          <div>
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
        </div>
      </section>

      {/* Fees */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
            {/* Fee Structure */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex items-center space-x-2 mb-2">
                <IndianRupee className="w-6 h-6 text-brand-red" />
                <h3 className="text-xl font-display font-bold text-slate-900">Fee Structure {feeYear}</h3>
              </div>
              <p className="text-slate-500 text-xs mb-6">
                All amounts in ₹, payable in two installments. Admission fee of ₹{admissionFee.toLocaleString('en-IN')} applies to new admissions only.
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {fees.map((group) => (
                  <div key={group.group}>
                    <h4 className="font-display font-bold text-sm text-brand-blue mb-2">{group.group}</h4>
                    <div className="overflow-x-auto rounded-xl border border-slate-100">
                      <table className="w-full text-xs sm:text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider">
                          <tr>
                            <th className="px-3 py-2 font-bold">Installment</th>
                            <th className="px-3 py-2 font-bold text-right">Tuition</th>
                            <th className="px-3 py-2 font-bold text-right">Other</th>
                            <th className="px-3 py-2 font-bold text-right">Term</th>
                            <th className="px-3 py-2 font-bold text-right">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[...group.installments, group.total].map((row) => (
                            <tr
                              key={row.label}
                              className={row.label === 'Total' ? 'bg-brand-blue/5 font-bold text-slate-900' : 'border-t border-slate-100 text-slate-600'}
                            >
                              <td className="px-3 py-2">{row.label}</td>
                              <td className="px-3 py-2 text-right">{row.tuition.toLocaleString('en-IN')}</td>
                              <td className="px-3 py-2 text-right">{row.other.toLocaleString('en-IN')}</td>
                              <td className="px-3 py-2 text-right">{row.term.toLocaleString('en-IN')}</td>
                              <td className="px-3 py-2 text-right">{row.total.toLocaleString('en-IN')}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </div>
      </section>

      {/* Online Admission Form */}
      <section id="admission-form" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 scroll-mt-28">
        <div className="text-center mb-8">
          <span className="text-brand-red font-extrabold text-xs uppercase tracking-widest bg-brand-red/5 px-3.5 py-1.5 rounded-full">
            Apply Online
          </span>
          <h2 className="text-3xl font-display font-black text-slate-900 mt-4">Student Admission Form</h2>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">
            The same details as our printed admission form, in four short steps. Fields marked * are required.
          </p>
        </div>
        <AdmissionForm />
      </section>

    </div>
  );
};

export default Admissions;
