import { Music, Calendar, FileText, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Academics = () => {
  const sections = [
    {
      title: "Pre-Primary Section (Playgroup to Sr. KG)",
      desc: "Where The World School began in 2010. Play-based, experiential learning builds early language, numeracy, motor skills and confidence.",
      subjects: "Phonics, Early Numeracy, Storytelling, Art & Craft, Rhymes, Dance & Movement"
    },
    {
      title: "Primary Section (Grade I to IV)",
      desc: "Strong foundations in languages, mathematics and environmental studies, taught in digital classrooms with individual attention.",
      subjects: "English, Hindi, Marathi, Mathematics, Environmental Studies (EVS), Computers, Art & Craft"
    },
    {
      title: "Middle School (Grade V to VIII)",
      desc: "Concepts come alive through the science and math labs, with growing emphasis on reading, writing and independent thinking.",
      subjects: "English, Hindi, Marathi/Sanskrit, Mathematics, Science, Social Science, Computers"
    },
    {
      title: "Secondary Section (Grade IX & X)",
      desc: "Focused preparation for the CBSE Class X board examinations, with regular practice, lab work and guidance from experienced subject teachers.",
      subjects: "English, Hindi/Sanskrit, Mathematics, Science, Social Science, Information Technology"
    }
  ];

  return (
    <div className="pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 pt-28 pb-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4">Academic Programs</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            CBSE curriculum from Playgroup to Grade X, built on experiential learning and individual attention.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: School Stages */}
          <div className="lg:col-span-8 space-y-8">
            <h2 className="text-2xl font-display font-black text-slate-900 border-l-4 border-brand-red pl-3 mb-6">
              Our Academic Curriculum
            </h2>
            
            {sections.map((sec, idx) => (
              <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <h3 className="text-lg font-bold text-brand-blue mb-2">{sec.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{sec.desc}</p>
                <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl text-xs font-semibold text-slate-500">
                  <span className="text-brand-red font-bold uppercase tracking-wide block mb-1">Key Focus Subjects:</span>
                  {sec.subjects}
                </div>
              </div>
            ))}

            {/* Co-Curricular & STEM */}
            <div className="bg-gradient-to-tr from-slate-900 to-slate-950 text-white p-8 rounded-3xl mt-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-red/10 rounded-full blur-2xl"></div>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center space-x-3 text-brand-gold">
                  <Music className="w-6 h-6" />
                  <span className="font-bold text-xs uppercase tracking-widest">Beyond the Classroom</span>
                </div>
                <h3 className="text-2xl font-display font-black">Activities & Values</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Our dance & yoga hall, audio-video hall, computer lab and library give students room to grow beyond textbooks. Our students have won gold in kick boxing and SOF Olympiads. Throughout, we instil self-discipline, social responsibility and global consciousness.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Academic Calendar & Downloads */}
          <div className="lg:col-span-4 space-y-8">
            {/* Term Calendar Summary */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
              <div className="flex items-center space-x-2 text-brand-red mb-4">
                <Calendar className="w-5 h-5" />
                <h4 className="font-display font-bold text-base">Term Schedules</h4>
              </div>
              <div className="space-y-4 text-xs font-semibold">
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-slate-400 block uppercase">Term I (June - October)</span>
                  <span className="text-slate-800 text-sm block mt-0.5">Periodic Assessment-I & Half-Yearly Exams</span>
                </div>
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-slate-400 block uppercase">Term II (November - March)</span>
                  <span className="text-slate-800 text-sm block mt-0.5">Periodic Assessment-II & Annual Examinations</span>
                </div>
                <div>
                  <span className="text-slate-400 block uppercase">Board Examinations</span>
                  <span className="text-slate-800 text-sm block mt-0.5">CBSE Class X (as per the CBSE schedule)</span>
                </div>
              </div>
            </div>

            {/* Downloads Block */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
              <div className="flex items-center space-x-2 text-brand-blue mb-4">
                <FileText className="w-5 h-5" />
                <h4 className="font-display font-bold text-base">Download Resources</h4>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed mb-4">
                Download the admission form and the school's CBSE mandatory public disclosure.
              </p>
              <div className="space-y-3">
                <a
                  href="/AdmissionForm.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 text-xs font-bold text-slate-700 transition-colors"
                >
                  <span>Admission Form (PDF)</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </a>
                <a
                  href="https://www.theworldschoolwashim.com/assets/mandatory/mandatory-Public-disclosure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 text-xs font-bold text-slate-700 transition-colors"
                >
                  <span>Mandatory Public Disclosure (PDF)</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Call to action */}
            <div className="bg-gradient-to-r from-brand-red to-rose-600 text-white p-6 rounded-2xl shadow-lg shadow-brand-red/10 text-center">
              <h4 className="font-display font-bold text-lg mb-2">Admissions Open</h4>
              <p className="text-white/80 text-xs mb-4">
                Fees for 2025-26 start at ₹23,700 per year. See the full fee structure.
              </p>
              <Link
                to="/admissions"
                className="inline-block bg-white text-brand-red font-bold text-xs px-5 py-2.5 rounded-lg shadow-md hover:scale-[1.02] active:scale-95 transition-all"
              >
                Start Admission Now
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Academics;
