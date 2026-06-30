import { Tv, Cpu, HelpCircle, BookOpen, Library, Flame, Activity, ShieldCheck, HeartPulse, UserCheck, Bus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Facilities = () => {
  const facilityList = [
    {
      name: "Smart Classrooms",
      desc: "Every room has internet-enabled interactive displays, digital projector systems, and ergonomic seating arrangements. Visual instruction turns abstract theories into memorable concepts.",
      icon: Tv,
      color: "text-blue-600 bg-blue-50 border-blue-100"
    },
    {
      name: "Robotics Lab",
      desc: "Featuring STEM modular toolkits, IoT sensors, microcontrollers, and computing workstations. Students code simple automation models and logical machinery.",
      icon: Cpu,
      color: "text-purple-600 bg-purple-50 border-purple-100"
    },
    {
      name: "Computer Lab",
      desc: "High-speed workstations with software tools supporting scratch programming, basic application development, office suites, and creative drafting labs.",
      icon: HelpCircle,
      color: "text-sky-500 bg-sky-50 border-sky-100"
    },
    {
      name: "Science Labs",
      desc: "Specialized platforms for physics, chemistry, and biology tasks. Full safety apparatus, clean ventilation hoods, and glass-view observation boards.",
      icon: BookOpen,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100"
    },
    {
      name: "Digital Library",
      desc: "Over 5,000 reference books, encyclopedias, children literature classics, national science journals, and individual tablet setups for digital database reading.",
      icon: Library,
      color: "text-amber-600 bg-amber-50 border-amber-100"
    },
    {
      name: "Sports Ground",
      desc: "Vast outdoor turf for volleyball, basketball training, and professional athletic lanes. Guides lead structured training sessions for school teams.",
      icon: Flame,
      color: "text-rose-600 bg-rose-50 border-rose-100"
    },
    {
      name: "Indoor Games Arena",
      desc: "Equipped with table tennis layouts, international standard carrom sets, chess tables, and developmental board setups supporting strategic logic.",
      icon: Activity,
      color: "text-teal-600 bg-teal-50 border-teal-100"
    },
    {
      name: "Secure School Bus Network",
      desc: "Full school buses tracking via centralized GPS grids. Attendant support, verified license drivers, speed governors, and CCTV cameras are standard.",
      icon: Bus,
      color: "text-orange-600 bg-orange-50 border-orange-100"
    },
    {
      name: "CCTV Security",
      desc: "Complete 24/7 coverage of all entrances, corridors, open playgrounds, and common lobbies. Central control panel manned by trained security guards.",
      icon: ShieldCheck,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100"
    },
    {
      name: "Medical Room",
      desc: "First-aid supplies, rest beds, temperature monitoring tools, and tie-ups with Washim emergency care clinics. Fully qualified nurse on board during hours.",
      icon: HeartPulse,
      color: "text-red-650 bg-red-50 border-red-100"
    },
    {
      name: "Activity Room",
      desc: "Specialized room for pre-primary section featuring learning widgets, building blocks, musical instrument arrays, and puppet stages for storytelling.",
      icon: UserCheck,
      color: "text-fuchsia-600 bg-fuchsia-50 border-fuchsia-100"
    }
  ];

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4 mt-4">School Facilities</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Exploring the infrastructural support we deploy to assist child safety, technological growth, and comfort.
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
                <span className="text-brand-red">● Modern Campus</span>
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
              We cover all locations in Washim city, and run scheduled trips to nearby towns. Read detailed schedules, map lines, and bus policies.
            </p>
            <div className="pt-2">
              <Link
                to="/transport"
                className="inline-flex bg-white hover:bg-slate-50 text-brand-blue font-bold text-sm px-6 py-3 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
              >
                Check Bus Routes & Schedules
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Facilities;
