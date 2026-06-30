import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Trophy,
  BookOpen,
  Play,
  X,
  ChevronDown,
  Compass,
  Cpu,
  Tv,
  GraduationCap,
  Bus,
  Library,
  Flame,
  Mail,
  Phone,
  ArrowUpRight
} from 'lucide-react';
import { staffMembers } from '../data/staff';


const Home = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const heroBanners = [
    { url: '/school_campus_front.png', title: 'State-of-the-Art Infrastructure', desc: 'Lush green academic campus in Washim designed for safety and visual learning.' },
    { url: '/school_classroom.png', title: 'Digital Smart Classrooms', desc: 'Modern interactive visual boards and individual guidance setups for students.' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % heroBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroBanners.length]);

  const stats = [
    { label: 'Board Result Rate', value: '100%', icon: Trophy },
    { label: 'Years of Excellence', value: '12+', icon: Sparkles },
    { label: 'Experienced Mentors', value: '45%', icon: GraduationCap },
    { label: 'Modern Laboratories', value: '6+', icon: Cpu },
  ];

  const highlights = [
    {
      title: "Is My Child Safe?",
      desc: "Our campus has 24/7 CCTV monitoring, trained security personnel, strict gate check-ins, and double-verified tracking for school buses.",
      icon: ShieldCheck,
      color: "from-emerald-500/20 to-teal-500/10 text-emerald-600"
    },
    {
      title: "Why Choose Our Curriculum?",
      desc: "Our CBSE-affiliated curriculum blends robotics, smart classroom learning, and active sports to build logic, creativity, and leadership.",
      icon: Compass,
      color: "from-blue-500/20 to-indigo-500/10 text-blue-600"
    },
    {
      title: "What Facilities Are Available?",
      desc: "Equipped with specialized physics, chemistry, biology, computer labs, an advanced robotics hub, indoor sports arenas, and a digital library.",
      icon: Cpu,
      color: "from-amber-500/20 to-orange-500/10 text-amber-600"
    }
  ];

  const facilities = [
    { name: 'Smart Classrooms', desc: 'Digital interactive boards for visual learning.', icon: Tv },
    { name: 'Robotics Lab', desc: 'Hands-on training in coding, IoT, and AI logic.', icon: Cpu },
    { name: 'Science Labs', desc: 'Fully equipped physics, chemistry, and biology setups.', icon: BookOpen },
    { name: 'Digital Library', desc: 'A vast repository of reference books and digital assets.', icon: Library },
    { name: 'Sports Ground', desc: 'Volleyball, basketball, and professional athletic track.', icon: Flame },
    { name: 'School Bus Network', desc: 'GPS-enabled and CCTV-secured transportation.', icon: Bus }
  ];

  const faqData = [
    {
      q: "What are the school timings for Nursery and Grade classes?",
      a: "Pre-primary section (Nursery, LKG, UKG) operates from 8:30 AM to 12:30 PM. Grades I to X run from 7:55 AM to 2:10 PM, Monday through Saturday. Second Saturdays are holidays."
    },
    {
      q: "How does the admission process work for the academic year 2026-27?",
      a: "Admissions begin by filling the Inquiry Form online or visiting the campus counselor. Post counselling, parents complete document verification and submit a basic assessment before finalizing fees."
    },
    {
      q: "Is school transport available for all areas in and around Washim?",
      a: "Yes. The World School operates a comprehensive fleet of modern buses spanning all major areas of Washim city and neighboring localities. Every bus has GPS tracking and a female attendant."
    },
    {
      q: "What is the teacher-to-student ratio at the school?",
      a: "To ensure personalized attention, we maintain a strict ratio of 1:25. This lets teachers customize instruction, run interactive micro-activities, and build close mentorship."
    },
    {
      q: "Are co-curricular programs like robotics and sports compulsory?",
      a: "We believe in holistic growth. While academics are central, co-curricular programs (robotics training, physical fitness, art, and public speaking) are woven into the weekly timetable to foster critical life skills."
    }
  ];

  const testimonials = [
    {
      quote: "The academic standards at The World School are remarkable. But what really sets them apart is their focus on safety and values. My daughter loves the robotics sessions and has grown so confident.",
      author: "Mrs. Sunita Deshmukh",
      role: "Parent of Grade VI Student",
      rating: 5
    },
    {
      quote: "Our child transitioned from a school in Pune to Washim, and we were worried about the curriculum change. The smart classrooms, cooperative teachers, and excellent sports facilities exceeded our expectations.",
      author: "Mr. Rajesh Wankhede",
      role: "Parent of Grade VIII Student",
      rating: 5
    }
  ];

  return (
    <div className="flex flex-col overflow-x-hidden">
      
      {/* 1. Hero Banner */}
      <section className="relative bg-gradient-to-b from-blue-50/70 via-white to-slate-50 pt-28 pb-20 lg:pt-36 lg:pb-32 flex items-center overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/10 w-[400px] h-[400px] bg-brand-blue/5 rounded-full blur-3xl animate-pulse-subtle"></div>
        <div className="absolute bottom-1/4 right-1/10 w-[400px] h-[400px] bg-brand-red/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Heading, highlights and CTAs */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 bg-brand-red/10 border border-brand-red/20 text-brand-red px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest animate-pulse-subtle"
              >
                <Sparkles className="w-4 h-4 text-brand-gold animate-bounce" />
                <span>Admissions Open 2026-27</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-brand-blue leading-tight"
              >
                The World School, <br />
                <span className="text-brand-red relative inline-block">
                  Washim
                  <svg className="absolute -bottom-2.5 left-0 w-full h-3 text-brand-red/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 0 100 5 L 100 10 L 0 10 Z" fill="currentColor" />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg sm:text-xl font-display font-bold text-slate-800"
              >
                CBSE Affiliated • Nursery to Grade X
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-slate-500 text-sm sm:text-base max-w-xl leading-relaxed font-medium"
              >
                Equipping young students with critical reasoning, advanced robotics skills, co-curricular arts, and a safe learning campus. 
              </motion.p>

              {/* Key Bullet List */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="grid grid-cols-2 gap-y-2 gap-x-4 max-w-md pt-2 text-xs sm:text-sm text-slate-700 font-bold"
              >
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">✓</span>
                  <span>Smart Classrooms</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">✓</span>
                  <span>Robotics & Coding</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">✓</span>
                  <span>Advanced Sports Arena</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">✓</span>
                  <span>GPS Secured Transit</span>
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4"
              >
                <Link
                  to="/admissions"
                  className="w-full sm:w-auto bg-gradient-to-r from-brand-red to-rose-600 text-white px-8 py-4 rounded-xl font-bold text-base hover:shadow-xl hover:shadow-brand-red/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-8 py-4 rounded-xl font-bold text-base transition-all flex items-center justify-center space-x-2 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-sm"
                >
                  <Play className="w-4 h-4 fill-slate-800 text-slate-800" />
                  <span>Book Campus Visit</span>
                </button>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex items-center space-x-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest pt-4"
              >
                <span>● CBSE Affiliation</span>
                <span>● 1:25 Ratio</span>
                <span>● 24/7 Security</span>
              </motion.div>
            </div>

            {/* Right Column: Interactive Banner Image Carousel */}
            <div className="lg:col-span-6 relative w-full h-[320px] sm:h-[420px] md:h-[480px] lg:h-[520px] xl:h-[560px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white mt-8 lg:mt-0 bg-slate-100">
              
              {/* Image Transition Slider */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img
                    src={heroBanners[activeSlide].url}
                    alt={heroBanners[activeSlide].title}
                    className="w-full h-full object-cover"
                  />
                  {/* Backdrop shading for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20"></div>
                </motion.div>
              </AnimatePresence>

              {/* Translucent Banner Details Overlay */}
              <div className="absolute bottom-0 inset-x-0 p-5 text-white z-10">
                <span className="text-[9px] font-bold tracking-widest uppercase bg-brand-red px-2 py-0.5 rounded-md mb-1.5 inline-block">
                  Featured
                </span>
                <h4 className="font-display font-black text-base sm:text-lg text-white leading-tight">
                  {heroBanners[activeSlide].title}
                </h4>
                <p className="text-[10px] sm:text-xs text-slate-300 mt-1 leading-relaxed">
                  {heroBanners[activeSlide].desc}
                </p>
              </div>

              {/* Dot navigation indicators */}
              <div className="absolute top-4 right-4 flex space-x-1.5 z-20 bg-slate-950/30 backdrop-blur-xs px-2.5 py-1.5 rounded-full border border-white/10">
                {heroBanners.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                      activeSlide === idx ? 'bg-white w-4' : 'bg-white/50'
                    }`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Side Floating Tag: Campus Standard */}
              <div className="absolute top-4 left-4 bg-brand-blue/90 backdrop-blur-xs border border-brand-blue/20 text-white rounded-lg px-2.5 py-1 text-[9px] font-bold tracking-wider uppercase z-20">
                ★ Washim Campus
              </div>
            </div>

          </div>

          {/* Stats Bar (Scrolled Bottom margin helper) */}
          <div className="pt-16 max-w-4xl mx-auto border-t border-slate-200/80 mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="text-2xl sm:text-3xl font-black text-brand-blue">{stat.value}</div>
                <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Highlights / Questions Section */}
      <section className="py-10 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red font-extrabold text-xs uppercase tracking-widest bg-brand-red/5 px-3.5 py-1.5 rounded-full">
              Why We Differ
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 mt-4 max-w-xl mx-auto">
              Addressing What Matters to Parents
            </h2>
            <p className="text-slate-500 text-sm mt-3 max-w-lg mx-auto">
              We understand you want the best environment for your child. Here is how we deliver excellence daily.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl border border-slate-100 bg-slate-50 shadow-sm flex flex-col items-start transition-all"
              >
                <div className={`p-4 rounded-xl bg-gradient-to-br ${h.color} mb-6`}>
                  <h.icon className="w-6 h-6 shrink-0" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{h.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About School & Director Message */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

            {/* Visual Column — premium image card */}
            <div className="lg:col-span-5 relative min-h-[520px]">

              {/* Decorative glow rings behind the card */}
              <div className="absolute -inset-3 bg-gradient-to-br from-brand-blue/30 via-brand-red/10 to-brand-gold/20 rounded-[2rem] blur-2xl opacity-60"></div>
              <div className="absolute -inset-1 bg-gradient-to-tr from-brand-blue/10 to-transparent rounded-[2rem]"></div>

              {/* Main card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group h-full min-h-[520px]">

                {/* Photo with zoom on hover */}
                <img
                  src="/student.png"
                  alt="Students at The World School"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108 scale-105"
                />

                {/* Layered gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-slate-900/10"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/25 via-transparent to-brand-red/15"></div>

                {/* Shimmer line accent across top */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-gold/60 to-transparent"></div>

                {/* Top badges row */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  {/* ESTD pill */}
                  <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-3.5 py-2 shadow-lg">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-gold to-amber-600 flex items-center justify-center shadow-inner">
                      <GraduationCap className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-white text-[11px] font-black uppercase tracking-wider">ESTD 2014</span>
                  </div>

                  {/* Verified pill */}
                  <div className="flex items-center space-x-1.5 bg-brand-red/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg shadow-brand-red/40 border border-white/10">
                    <span>✓</span>
                    <span>CBSE Verified</span>
                  </div>
                </div>

                {/* Floating left stat */}
                <div className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-3 py-3 text-center shadow-lg">
                  <p className="text-white font-black text-lg leading-none">100%</p>
                  <p className="text-white/70 text-[9px] font-bold uppercase tracking-wider mt-1">Board<br/>Results</p>
                </div>

                {/* Floating right stat */}
                <div className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-3 py-3 text-center shadow-lg">
                  <p className="text-white font-black text-lg leading-none">12+</p>
                  <p className="text-white/70 text-[9px] font-bold uppercase tracking-wider mt-1">Years<br/>Trust</p>
                </div>

                {/* Bottom info panel */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="bg-gradient-to-r from-slate-900/98 to-slate-800/95 backdrop-blur-lg rounded-2xl p-4 border border-white/10 shadow-2xl">
                    {/* Top divider line */}
                    <div className="h-px bg-gradient-to-r from-brand-blue/50 via-brand-gold/50 to-brand-red/50 mb-3 rounded-full"></div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-display font-black text-sm leading-tight">CBSE Affiliation Code</p>
                        <p className="text-slate-400 text-[10px] mt-0.5">📍 Washim, Maharashtra</p>
                        <div className="flex items-center space-x-0.5 mt-1.5">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-brand-gold text-[11px]">★</span>
                          ))}
                          <span className="text-slate-400 text-[9px] ml-1 font-semibold">Top Rated</span>
                        </div>
                      </div>

                      <div className="shrink-0 text-center">
                        <div className="bg-gradient-to-b from-brand-red to-rose-800 text-white font-black px-3.5 py-2.5 rounded-xl shadow-lg shadow-brand-red/40 leading-tight border border-white/10">
                          <p className="text-[9px] uppercase tracking-widest opacity-70">Aff. No.</p>
                          <p className="text-xs mt-0.5 tracking-wide">1130985</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <span className="text-brand-blue font-extrabold text-xs uppercase tracking-widest bg-brand-blue/5 px-3.5 py-1.5 rounded-full w-fit">
                Academics & Leadership
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950">
                A Visionary School Nurturing Future Global Leaders
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                At The World School, Washim, we believe education goes beyond standard textbooks. We strive to instill values, encourage analytical curiosity, and prepare students to face global challenges. Under our CBSE curriculum model, our classrooms leverage smart boards, digital learning tools, and robotics instruction.
              </p>

              {/* Director Block */}
              <div className="border border-slate-200 bg-slate-50 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                <img
                  src="/Pankaj-Bajad-D.jpg"
                  alt="Director"
                  className="w-14 h-14 rounded-full object-cover object-top shrink-0 border-2 border-white shadow"
                />
                <div>
                  <blockquote className="text-slate-700 italic text-sm mb-1.5 font-medium leading-relaxed">
                    "We do not teach subjects; we inspire learners. Our mission is to guide student potential to its absolute peak."
                  </blockquote>
                  <p className="text-xs font-black text-brand-blue">
                    Director. Pankaj Bajad <span className="text-slate-500 font-normal">• Founder & Director (M.Tech, 18 Years Exp)</span>
                  </p>
                </div>
              </div>

              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center space-x-2 text-brand-red font-bold hover:text-red-700 transition-colors text-sm"
                >
                  <span>Read Director & Principal message</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Facilities Highlights */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red font-extrabold text-xs uppercase tracking-widest bg-brand-red/5 px-3.5 py-1.5 rounded-full">
              Campus Facilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 mt-4">
              Modern Infrastructure for Modern Learners
            </h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">
              Our campus features premium facilities engineered to assist interactive learning and co-curricular projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac, idx) => (
              <div
                key={idx}
                className="group border border-slate-100 bg-slate-50 hover:bg-slate-950 hover:border-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-blue/5 group-hover:bg-brand-red text-brand-blue group-hover:text-white flex items-center justify-center mb-6 transition-colors duration-300">
                  <fac.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-display text-slate-950 group-hover:text-white mb-2">
                  {fac.name}
                </h3>
                <p className="text-slate-500 group-hover:text-slate-400 text-sm leading-relaxed">
                  {fac.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/facilities"
              className="inline-flex items-center space-x-2 bg-slate-950 hover:bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md transition-all active:scale-95"
            >
              <span>Explore All Facilities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Trust-building/Achievements Bar */}
      <section className="py-20 bg-slate-950 text-white relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-brand-gold font-bold text-xs uppercase tracking-widest border border-brand-gold/30 px-3 py-1 rounded-full bg-brand-gold/5">
                Hall of Fame
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black">
                Delivering Excellence, Winning Trust
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                We believe results speak louder than claims. Our academic board aggregates top CBSE standings, Olympiad rankings, and regional sports trophies annually.
              </p>
              <div className="pt-4">
                <Link
                  to="/achievements"
                  className="inline-flex items-center space-x-2 text-brand-gold font-bold hover:text-amber-500 transition-colors text-sm"
                >
                  <span>View Student Success Stories</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "CBSE Board Results", desc: "Highest score of 98.4% with all students passing in First Division.", metric: "100% Passes" },
                { title: "Science Olympiad", desc: "4 state-level rankers with gold medallions in National Olympiad.", metric: "State Ranks" },
                { title: "District Sports Meet", desc: "Champions in Under-14 Volleyball & District Chess championship.", metric: "Gold Medals" },
                { title: "Robotics Exhibition", desc: "First prize at regional innovative STEM prototyping contest.", metric: "1st Position" }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all duration-300">
                  <span className="text-brand-gold text-xs font-bold uppercase tracking-wider block mb-2">{item.metric}</span>
                  <h4 className="font-display font-bold text-lg text-slate-100 mb-1">{item.title}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* People Behind The School Section */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-blue font-extrabold text-xs uppercase tracking-widest bg-brand-blue/5 px-3.5 py-1.5 rounded-full">
              Leadership & Governance
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 mt-4">
              People Behind The School
            </h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">
              Meet the visionary educators and operational administrators guiding our students toward global horizons.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {staffMembers.map((member) => (
              <motion.div
                key={member.id}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl border border-slate-200/60 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group h-full"
              >
                <div className="flex-1 flex flex-col">
                  {/* Photo area */}
                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-white text-xs font-bold bg-brand-blue px-2.5 py-1 rounded-md">
                        {member.qualification}
                      </span>
                    </div>
                  </div>

                  {/* Text details */}
                  <div className="p-6 flex-1">
                    <h3 className="font-display font-black text-lg text-slate-950 mb-1">{member.name}</h3>
                    <p className="text-brand-red font-bold text-xs tracking-wider uppercase mb-3">{member.designation}</p>
                    <p className="text-slate-500 text-xs line-clamp-3 leading-relaxed font-medium">
                      {member.bio}
                    </p>
                  </div>
                </div>

                {/* Card footer CTA */}
                <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex space-x-2">
                    <a
                      href={`mailto:${member.email}`}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-brand-red/10 text-slate-600 hover:text-brand-red flex items-center justify-center transition-colors"
                      title={member.email}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                    <a
                      href={`tel:${member.phone.replace(/\s+/g, '')}`}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-brand-blue/10 text-slate-600 hover:text-brand-blue flex items-center justify-center transition-colors"
                      title={member.phone}
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>
                  
                  <Link
                    to={`/desk/${member.id}`}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-brand-blue hover:text-blue-800 transition-colors uppercase tracking-wider"
                  >
                    <span>View Desk</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red font-extrabold text-xs uppercase tracking-widest bg-brand-red/5 px-3.5 py-1.5 rounded-full">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 mt-4">
              What Parents Say About Us
            </h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">
              Read authentic feedback from parents about the educational quality, teacher attention, and growth here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-100 p-8 rounded-2xl relative shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i} className="text-brand-gold text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm italic leading-relaxed mb-6 font-medium">
                    "{t.quote}"
                  </p>
                </div>
                <div className="border-t border-slate-200/60 pt-4 flex justify-between items-center">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{t.author}</h4>
                    <p className="text-xs text-slate-500 font-semibold">{t.role}</p>
                  </div>
                  <span className="text-brand-red text-xs font-bold bg-brand-red/10 px-2.5 py-1 rounded-full uppercase">Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Upcoming Events / Dynamic Calendar */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <span className="text-brand-blue font-extrabold text-xs uppercase tracking-widest bg-brand-blue/5 px-3.5 py-1.5 rounded-full">
                Calendar & News
              </span>
              <h2 className="text-3xl font-display font-black text-slate-950">
                School Events & Important Notices
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Stay updated with the latest workshops, exam schedules, holidays, and active camp events.
              </p>
              <div className="pt-4">
                <Link
                  to="/events"
                  className="inline-flex items-center space-x-2 text-brand-red font-bold hover:text-red-700 transition-colors text-sm"
                >
                  <span>View Complete School Calendar</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {[
                { date: "July 04, 2026", title: "First Parent-Teacher Meeting (PTM)", tag: "Meeting", tagColor: "bg-amber-100 text-amber-700" },
                { date: "July 15, 2026", title: "Inter-House Robotics Hackathon", tag: "Competition", tagColor: "bg-blue-100 text-blue-700" },
                { date: "Aug 15, 2026", title: "Independence Day Celebrations & Art Fest", tag: "Function", tagColor: "bg-emerald-100 text-emerald-700" },
                { date: "Aug 22, 2026", title: "Periodic Assessment-I Examination Schedule", tag: "Notice", tagColor: "bg-rose-100 text-rose-700" }
              ].map((ev, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 text-brand-blue" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 font-bold block">{ev.date}</span>
                      <h4 className="font-display font-bold text-sm text-slate-800 mt-0.5">{ev.title}</h4>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${ev.tagColor}`}>
                    {ev.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Accordion Section */}
      <section className="py-10 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red font-extrabold text-xs uppercase tracking-widest bg-brand-red/5 px-3.5 py-1.5 rounded-full">
              Got Questions?
            </span>
            <h2 className="text-3xl font-display font-black text-slate-950 mt-4">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-sm mt-3">
              Quick answers to the questions most commonly asked by parents.
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="border border-slate-100 rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full bg-slate-50 hover:bg-slate-100/75 px-6 py-5 flex items-center justify-between text-left font-bold text-slate-900 font-display transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-brand-red' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden bg-white"
                      >
                        <div className="p-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Pre-Footer Admissions CTA Panel */}
      <section className="py-16 bg-gradient-to-br from-brand-blue to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent)] pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-4">
            Ready to Give Your Child a Global Advantage?
          </h2>
          <p className="text-slate-200 text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            Download our informative prospectus, fill out the quick inquiry sheet, or schedule a physical guided tour around our digital classrooms.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/admissions"
              className="w-full sm:w-auto bg-gradient-to-r from-brand-red to-rose-600 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all text-sm"
            >
              Start Admission Process
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-white border border-white/20 py-3.5 px-8 rounded-xl font-bold transition-all text-sm"
            >
              Contact Counselor
            </Link>
          </div>
        </div>
      </section>

      {/* 10. School Tour Video Modal (State controlled) */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white border border-slate-200 max-w-3xl w-full rounded-2xl overflow-hidden shadow-2xl relative"
            >
              <div className="flex justify-between items-center p-4 border-b border-slate-100">
                <h3 className="text-brand-blue font-display font-bold">Virtual Campus Tour</h3>
                <button
                  onClick={() => setIsVideoModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 hover:bg-slate-50 p-1.5 rounded-lg border border-slate-200 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="aspect-video bg-slate-50 flex flex-col items-center justify-center text-center p-8">
                {/* Mock Video player for premium design */}
                <div className="w-20 h-20 bg-brand-red/10 border border-brand-red/20 rounded-full flex items-center justify-center text-brand-red mb-4 animate-float">
                  <Play className="w-8 h-8 fill-brand-red" />
                </div>
                <h4 className="text-slate-800 font-bold text-lg mb-2">Guided Campus Tour Presentation</h4>
                <p className="text-slate-500 text-xs max-w-sm mb-6">
                  Interactive visual tour showing classrooms, computer laboratory, sports playground, and green fields.
                </p>
                <div className="flex space-x-3">
                  <Link
                    to="/contact"
                    onClick={() => setIsVideoModalOpen(false)}
                    className="bg-brand-red hover:bg-brand-red/90 text-white font-bold text-xs px-5 py-2.5 rounded-lg transition-colors"
                  >
                    Schedule Physical Visit
                  </Link>
                  <button
                    onClick={() => setIsVideoModalOpen(false)}
                    className="border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold text-xs px-5 py-2.5 rounded-lg transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
