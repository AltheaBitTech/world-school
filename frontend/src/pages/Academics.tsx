import { Cpu, Calendar, FileText, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Academics = () => {
  const sections = [
    {
      title: "Pre-Primary Section (Nursery, LKG, UKG)",
      desc: "Fostering motor coordination, early phonics, sensory tasks, and cognitive reasoning. We leverage play-based learning and activity rooms.",
      subjects: "Phonics, Basic Numeracy, Storytelling, Creative Art, Environmental Awareness"
    },
    {
      title: "Primary Section (Grade I to V)",
      desc: "Constructing strong foundations in languages, basic math, and environmental studies. Smart boards are integrated to present animated science tasks.",
      subjects: "English, Hindi, Mathematics, Environmental Studies (EVS), ICT (Computers), Art & Craft"
    },
    {
      title: "Middle School (Grade VI to VIII)",
      desc: "Transitioning students into complex science lab work, secondary languages, and logical robotics modules. Special emphasis on building writing stamina.",
      subjects: "English, Science (Physics/Chemistry/Biology), Social Science, Maths, Sanskrit/Marathi, Robotics, Coding"
    },
    {
      title: "Secondary Section (Grade IX & X)",
      desc: "CBSE board preparatory stages. Specialized chemistry, physics, and biology practical assignments. Rigid weekly test calendars and mock board series.",
      subjects: "English Communicative, Mathematics Standard/Basic, Science, Social Science, Hindi/Sanskrit, Computer Applications"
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
            Detailed details of curriculum, co-curricular lists, exam timelines, and syllabus templates.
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
                  <Cpu className="w-6 h-6 animate-spin-slow" />
                  <span className="font-bold text-xs uppercase tracking-widest">STEM Education</span>
                </div>
                <h3 className="text-2xl font-display font-black">Integrated Robotics & Coding</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Every student from Grade IV upwards receives hands-on training in basic circuitry, Arduino coding, IoT prototyping, and sensor logic. We combine coding tools to build analytical minds ready for technological sciences.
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
                  <span className="text-slate-400 block uppercase">Vacations Schedule</span>
                  <span className="text-slate-800 text-sm block mt-0.5">Diwali Break (14 Days) • Summer Break (45 Days)</span>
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
                Click below to download syllabus formats, school pamphlets, or school calendars.
              </p>
              <div className="space-y-3">
                <a
                  href="#"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 text-xs font-bold text-slate-700 transition-colors"
                >
                  <span>School Prospectus 2026-27 (PDF)</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </a>
                <a
                  href="#"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 text-xs font-bold text-slate-700 transition-colors"
                >
                  <span>CBSE Board Calendar (PDF)</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </a>
                <a
                  href="#"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 text-xs font-bold text-slate-700 transition-colors"
                >
                  <span>Nursery Syllabus Structure (PDF)</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Call to action */}
            <div className="bg-gradient-to-r from-brand-red to-rose-600 text-white p-6 rounded-2xl shadow-lg shadow-brand-red/10 text-center">
              <h4 className="font-display font-bold text-lg mb-2">Admissions Open 2026-27</h4>
              <p className="text-white/80 text-xs mb-4">
                Book a physical counseling slot for direct information.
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
