import { Target, Compass, Heart, Award, Shield, Users, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { staffMembers } from '../data/staff';

const About = () => {
  const values = [
    { title: "Academic Excellence", desc: "Rigorous standards, smart conceptual teaching, and structured worksheets for board preparatives.", icon: Award },
    { title: "Holistic Safety", desc: "24/7 CCTV vigilance, secure transport networks, and absolute student care.", icon: Shield },
    { title: "Student Centricity", desc: "Classroom sizes capped at 25 for deep individual focus and student-teacher synergy.", icon: Users },
    { title: "Value System", desc: "Cultivating respect, national integration, community awareness, and ethics.", icon: Heart }
  ];

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      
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
            Dedicated to creating globally minded, technology-aware, and responsible citizens since 2014 in Washim.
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
              To be a global benchmark in early childhood and secondary learning, where children are empowered to cultivate logical competence, technological curiosity, and sound values, paving the way for lifelong success.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-start">
            <div className="p-3 bg-brand-red/5 text-brand-red rounded-xl mb-6">
              <Compass className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">Our Mission</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              To provide a vibrant, safe learning atmosphere under the CBSE guidelines, integrating robotics, digital classrooms, and physical sports, guided by experienced educators who value student safety and individual potential.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Sections */}
      {staffMembers.map((member, idx) => {
        const isEven = idx % 2 === 0;
        const categoryLabel = 
          member.designation === 'Principal' 
            ? 'Academic Leadership' 
            : idx === 0 
              ? 'Founding Message' 
              : 'Operational Leadership';
              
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
                    {member.designation} • {member.qualification} • {member.experience} Exp.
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
