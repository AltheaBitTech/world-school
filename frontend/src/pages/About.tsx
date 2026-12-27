import { useState } from 'react';
import { Target, Compass, Heart, Award, Globe, ChevronRight, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { staffMembers } from '../data/staff';
import { school, faculty, facultyLabels, facultyCount } from '../data/school';

type FacultyGroup = keyof typeof faculty;

const About = () => {
  const values = [
    { title: "Quality with Values", desc: "Quality CBSE education built on experiential learning, individual attention and strong values.", icon: Award },
    { title: "Self-Discipline", desc: "Helping every Worldling build the habits, focus and responsibility that last a lifetime.", icon: Target },
    { title: "Social Responsibility", desc: "Instilling patriotic and social values so students grow into responsible citizens.", icon: Heart },
    { title: "Global Consciousness", desc: "Preparing global citizens for the 21st century with awareness of world cultures.", icon: Globe }
  ];
  const [activeGroup, setActiveGroup] = useState<FacultyGroup>('PGT');

  return (
    <div className="pt-32 md:pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Page Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-display font-black mb-4 mt-6"
          >
            About Our School
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base"
          >
            Washim's first-of-its-kind CBSE school, nurturing progressive, humble and well-cultured citizens since {school.founded}.
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-start">
            <div className="p-3 bg-brand-blue/5 text-brand-blue rounded-xl mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">Our Vision</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {school.vision}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-start">
            <div className="p-3 bg-brand-red/5 text-brand-red rounded-xl mb-6">
              <Compass className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">Our Mission</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {school.mission}
            </p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-slate-600 text-sm leading-relaxed space-y-4">
          <h3 className="text-2xl font-display font-bold text-slate-900">Our Story</h3>
          <p>
            The World School was founded in {school.founded} in Washim, Maharashtra, beginning with pre-primary classes. Since then it has grown into a CBSE-affiliated school (Affiliation No. {school.affiliationNo}, School Code {school.schoolCode}) teaching children from {school.classes}.
          </p>
          <p>
            We follow the CBSE pattern with an emphasis on experiential learning and individual attention, with one goal: to develop global citizens for the 21st century.
          </p>
          <p className="font-display font-bold text-brand-red text-base">"{school.tagline}"</p>
        </div>
      </section>

      {/* Leadership Sections */}
      {staffMembers.map((member, idx) => {
        const isEven = idx % 2 === 0;
        const categoryLabel = 
          member.designation === 'Principal' 
            ? "Principal's Message"
            : "Director's Message";
              
        return (
          <section 
            key={member.id} 
            className={`py-16 border-b border-slate-100 ${isEven ? 'bg-white' : 'bg-slate-50'}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Photo Column */}
                <div className={`lg:col-span-4 flex justify-center ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                  <Link to={`/desk/${member.id}`} className="relative group block">
                    <div className={`absolute inset-0 bg-brand-blue/10 rounded-2xl scale-102 transition-transform duration-300 group-hover:rotate-6 ${isEven ? '-rotate-3' : 'rotate-3'}`}></div>
                    <div className="relative w-64 h-80 bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden shadow-md">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-xs font-bold bg-brand-blue px-3 py-1.5 rounded-lg shadow-md">
                          View Desk Details
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* Content Column */}
                <div className={`lg:col-span-8 space-y-6 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                  <span className={`font-bold text-xs uppercase tracking-widest block ${isEven ? 'text-brand-red' : 'text-brand-blue'}`}>
                    {categoryLabel}
                  </span>
                  <h2 className="text-3xl font-display font-black text-slate-900">
                    {member.name}
                  </h2>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    {[member.designation, member.qualification, member.experience && `${member.experience} Exp.`].filter(Boolean).join(' • ')}
                  </p>
                  <div className="text-slate-600 text-sm leading-relaxed space-y-4 font-medium">
                    <p>
                      "{member.bio}"
                    </p>
                  </div>
                  <div>
                    <Link
                      to={`/desk/${member.id}`}
                      className="inline-flex items-center space-x-2 text-brand-red font-bold hover:text-red-700 transition-colors text-sm"
                    >
                      <span>Read Message & Contact details</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Faculty */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-brand-blue font-bold text-xs uppercase tracking-widest block mb-2">Our Faculty</span>
          <h2 className="text-3xl font-display font-black text-slate-900">{facultyCount} Dedicated Educators</h2>
          <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">
            Each faculty member is both a teacher and a scholar, led by our Principal, Mrs. Namrata R. Makwana.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {(Object.keys(faculty) as FacultyGroup[]).map((g) => (
            <button
              key={g}
              onClick={() => setActiveGroup(g)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors ${
                activeGroup === g
                  ? 'bg-brand-blue text-white border-brand-blue'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-brand-blue'
              }`}
            >
              {g} · {faculty[g].length}
            </button>
          ))}
        </div>

        <p className="text-center text-slate-500 text-xs font-semibold uppercase tracking-widest mb-6">
          {facultyLabels[activeGroup]}
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          >
            {faculty[activeGroup].map((t) => (
              <div key={t.name} className="bg-white border border-slate-100 rounded-xl px-4 py-3 flex items-center space-x-3 shadow-sm">
                <div className="w-9 h-9 rounded-lg bg-brand-blue/5 text-brand-blue flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{t.name}</p>
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                    {activeGroup}{t.qualification ? ` · ${t.qualification}` : ''}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Core Values Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-2xl border border-slate-100 shadow-sm mt-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-black text-slate-900">Our Core Pillars</h2>
          <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto">
            These parameters guide our daily instruction and institutional governance.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <div key={i} className="flex flex-col items-center text-center p-4">
              <div className="p-3.5 bg-slate-50 text-brand-red rounded-xl border border-slate-100 mb-4">
                <v.icon className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold text-base text-slate-900 mb-2">{v.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;
