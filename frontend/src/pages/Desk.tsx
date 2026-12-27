import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, GraduationCap, Briefcase, ArrowLeft, Send } from 'lucide-react';
import { staffMembers } from '../data/staff';
import NotFound from './NotFound';

const Desk = () => {
  const { id } = useParams<{ id: string }>();
  const staff = staffMembers.find(member => member.id === id);

  if (!staff) {
    return <NotFound />;
  }

  return (
    <div className="pt-32 md:pt-24 pb-16 bg-slate-50 min-h-screen">
      {/* Back button and page indicator */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-slate-600 hover:text-brand-blue font-semibold transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xl relative overflow-hidden"
            >
              {/* Decorative background shapes */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-red/5 rounded-full blur-2xl"></div>
              
              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Profile Image Wrapper */}
                <div className="relative w-48 h-48 rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-slate-100 mb-6">
                  <img
                    src={staff.image}
                    alt={staff.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h1 className="text-2xl font-display font-black text-slate-950 mb-1">{staff.name}</h1>
                <p className="text-brand-red font-bold text-sm tracking-wide mb-6 uppercase bg-brand-red/5 px-3 py-1 rounded-full border border-brand-red/10">
                  {staff.designation}
                </p>

                {/* Attributes Grid */}
                {(staff.qualification || staff.experience) && (
                <div className="w-full space-y-4 border-t border-slate-100 pt-6">
                  {staff.qualification && (
                  <div className="flex items-center space-x-3 text-left">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Qualification</span>
                      <span className="text-sm font-semibold text-slate-800">{staff.qualification}</span>
                    </div>
                  </div>
                  )}

                  {staff.experience && (
                  <div className="flex items-center space-x-3 text-left">
                    <div className="w-10 h-10 rounded-xl bg-rose-50 text-brand-red flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Experience</span>
                      <span className="text-sm font-semibold text-slate-800">{staff.experience}</span>
                    </div>
                  </div>
                  )}
                </div>
                )}

              </div>
            </motion.div>
          </div>

          {/* Right Column - Details and Contact Info */}
          <div className="lg:col-span-8 space-y-8">
            {/* Biography Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-md"
            >
              <h2 className="text-xl font-display font-black text-slate-950 mb-6 relative inline-block">
                {staff.designation === 'Principal' ? "Principal's Desk" : "Director's Desk"}
                <span className="absolute -bottom-1.5 left-0 w-12 h-1 bg-brand-red rounded-full"></span>
              </h2>
              
              <div className="prose prose-slate text-slate-600 font-medium leading-relaxed text-base space-y-4">
                {staff.message.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                <p className="font-display font-bold text-slate-900 not-italic pt-2">
                  — {staff.name}, {staff.designation}
                </p>
              </div>
            </motion.div>

            {/* Contact Details Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-950 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/10 rounded-full blur-[80px] pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-[80px] pointer-events-none"></div>

              <div className="relative z-10">
                <h3 className="text-xl font-display font-black text-slate-100 mb-2">Get in Touch</h3>
                <p className="text-slate-400 text-sm mb-6">Contact details for administrative inquiry or meeting schedules.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email Box */}
                  <a
                    href={`mailto:${staff.email}`}
                    className="flex items-center space-x-4 p-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all hover:scale-[1.02] group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-red/20 text-brand-red flex items-center justify-center shrink-0 group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Email Address</span>
                      <span className="text-sm font-bold text-slate-200 block truncate">{staff.email}</span>
                    </div>
                  </a>

                  {/* Phone Box */}
                  <a
                    href={`tel:${staff.phone.replace(/\s+/g, '')}`}
                    className="flex items-center space-x-4 p-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all hover:scale-[1.02] group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-blue/20 text-brand-blue flex items-center justify-center shrink-0 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Direct Line</span>
                      <span className="text-sm font-bold text-slate-200 block">{staff.phone}</span>
                    </div>
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
                  <span className="font-medium">Please call ahead to schedule a meeting.</span>
                  <Link
                    to="/contact"
                    className="inline-flex items-center space-x-1.5 text-brand-red font-bold hover:text-red-400 transition-colors uppercase tracking-wider"
                  >
                    <span>General Contact Form</span>
                    <Send className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Desk;
