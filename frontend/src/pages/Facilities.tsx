import { Tv, Monitor, FlaskConical, Calculator, Library, Music, Droplets, Bus, Film } from 'lucide-react';
import { Link } from 'react-router-dom';

const Facilities = () => {
  const facilityList = [
    {
      name: "Digital Class Room",
      desc: "Classrooms equipped with digital teaching aids, so lessons become visual, interactive and easier to remember.",
      icon: Tv,
      color: "text-blue-600 bg-blue-50 border-blue-100"
    },
    {
      name: "Audio-Video Hall",
      desc: "A dedicated hall for audio-visual sessions, presentations, assemblies and school programmes.",
      icon: Film,
      color: "text-purple-600 bg-purple-50 border-purple-100"
    },
    {
      name: "Computer Lab",
      desc: "A computer lab where students learn computer skills hands-on, from basics to applications.",
      icon: Monitor,
      color: "text-sky-500 bg-sky-50 border-sky-100"
    },
    {
      name: "Science Lab",
      desc: "Practical experiments help students understand science concepts through experiential learning.",
      icon: FlaskConical,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100"
    },
    {
      name: "Math Lab",
      desc: "Models and activities that make mathematical ideas concrete and build problem-solving skills.",
      icon: Calculator,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100"
    },
    {
      name: "Dance & Yoga Hall",
      desc: "A dedicated space for dance, yoga and fitness activities that support students' overall development.",
      icon: Music,
      color: "text-rose-600 bg-rose-50 border-rose-100"
    },
    {
      name: "Library",
      desc: "A school library with books and reference material that encourages a lifelong reading habit.",
      icon: Library,
      color: "text-amber-600 bg-amber-50 border-amber-100"
    },
    {
      name: "Purified Drinking Water",
      desc: "Clean, purified drinking water is available for all students and staff on campus.",
      icon: Droplets,
      color: "text-teal-600 bg-teal-50 border-teal-100"
    },
    {
      name: "School Bus",
      desc: "School buses bring students to and from school from Washim and nearby areas.",
      icon: Bus,
      color: "text-orange-600 bg-orange-50 border-orange-100"
    }
  ];

  return (
    <div className="pt-32 md:pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4 mt-4">School Facilities</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            The facilities that support learning, activity and well-being on our campus.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilityList.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${item.color} mb-6 shrink-0`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{item.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{item.desc}</p>
              </div>
              <div className="text-xs font-bold text-slate-400 border-t border-slate-50 pt-4 flex items-center justify-between">
                <span>The World School</span>
                <span className="text-brand-red">● Our Campus</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bus Call Out */}
        <div className="bg-gradient-to-r from-brand-blue to-blue-900 text-white rounded-3xl p-8 md:p-12 mt-12 relative overflow-hidden shadow-xl">
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl translate-x-1/3 translate-y-1/3"></div>
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-brand-gold text-xs font-bold uppercase tracking-widest block">Safe Transport</span>
            <h3 className="text-2xl md:text-3xl font-display font-black">Is Transport Available to Your Area?</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Our school buses serve students from Washim and nearby areas. Find out how to check routes and stops for your locality.
            </p>
            <div className="pt-2">
              <Link
                to="/transport"
                className="inline-flex bg-white hover:bg-slate-50 text-brand-blue font-bold text-sm px-6 py-3 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
              >
                Transport Details
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Facilities;
