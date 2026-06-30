import { Trophy, BookOpen, Flag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Achievements = () => {
  const toppers = [
    { name: "Mast. Aryan Deshpande", score: "98.4%", year: "Class X - 2025", role: "School Topper (Science Stream focus)" },
    { name: "Miss. Shruti Kulkarni", score: "97.2%", year: "Class X - 2025", role: "Second Topper (English & Math perfect 100)" },
    { name: "Mast. Pranav Joshi", score: "96.8%", year: "Class X - 2025", role: "Third Topper (Computer Applications focus)" }
  ];

  const categories = [
    {
      title: "Science & Math Olympiads",
      desc: "Four state rankers in the National Cyber Olympiad and Unified Cyber Olympiad. Nine students bagged gold medallions in Science Olympiad (NSO).",
      icon: BookOpen,
      badge: "Academic"
    },
    {
      title: "District Athletics & Volleyball",
      desc: "Under-14 boys team clinched the District Volleyball Trophy at Washim. Under-17 girls won 2 gold medals in district track events.",
      icon: Flag,
      badge: "Sports"
    },
    {
      title: "STEM & Robotics Championship",
      desc: "First place at the regional science fair prototyping category with an IoT agricultural warning monitor.",
      icon: Trophy,
      badge: "Co-curricular"
    }
  ];

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4">Our Achievements</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Celebrating board results, Science Olympiad milestones, and district level sports championships.
          </p>
        </div>
      </section>

      {/* Class X Toppers Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm mb-12">
          <div className="text-center mb-10">
            <span className="text-brand-red font-bold text-xs uppercase tracking-widest block mb-2">Class X Board Outcomes</span>
            <h2 className="text-3xl font-display font-black text-slate-900">CBSE Toppers - Academic Year 2024-25</h2>
            <p className="text-slate-500 text-xs mt-2">Our students recorded a 100% pass outcome with an average aggregate score of 87.2%.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {toppers.map((top, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl relative text-center">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-brand-gold text-white flex items-center justify-center font-bold text-sm shadow-md">
                  {idx + 1}
                </div>
                <div className="text-3xl font-black text-brand-blue mb-2 mt-2">{top.score}</div>
                <h4 className="font-display font-bold text-base text-slate-800">{top.name}</h4>
                <p className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider mt-0.5">{top.year}</p>
                <p className="text-xs text-slate-500 mt-3 leading-relaxed border-t border-slate-200/50 pt-3">{top.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Categories of Awards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-slate-50 text-brand-red rounded-xl border border-slate-100 shrink-0">
                    <cat.icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase bg-brand-blue/5 text-brand-blue px-2.5 py-1 rounded-full">
                    {cat.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-display text-slate-900 mb-3">{cat.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed">{cat.desc}</p>
              </div>
              <div className="border-t border-slate-50 pt-4 mt-6 text-xs text-slate-400 font-semibold uppercase tracking-wider">
                ★ The World School Honor
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-slate-950 text-white rounded-3xl p-8 text-center max-w-3xl mx-auto border border-slate-900 shadow-xl">
          <h3 className="text-2xl font-display font-black mb-2">Want to Shape Your Child's Success?</h3>
          <p className="text-slate-400 text-xs max-w-md mx-auto mb-6">
            Our diagnostic approach helps children pinpoint gaps, build analytical concepts, and achieve board academic success.
          </p>
          <Link
            to="/admissions"
            className="inline-block bg-brand-red hover:bg-brand-red/90 text-white font-bold text-xs px-6 py-3 rounded-lg shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
          >
            Inquire About Admissions
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Achievements;
