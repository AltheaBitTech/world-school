import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Play,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Tv,
  GraduationCap,
  Bus,
  Library,
  Music,
  Calculator,
  Monitor,
  Mail,
  Phone,
  ArrowUpRight
} from 'lucide-react';
import { staffMembers } from '../data/staff';
import VideoSection from '../components/VideoSection';
import { school, awards, facultyCount, facilityNames, fees, feeYear, admissionFee } from '../data/school';


const SLIDE_DURATION = 6000;

const HERO_BANNERS = [
  {
    url: '/school_campus_front.jpg',
    tag: 'Our Campus',
    title: 'A CBSE School Since 2010',
    desc: 'Our campus on Sonkhas Road, Lakhala, Washim: the first of its kind school in Washim.',
    position: '18% center',
  },
  {
    url: '/school_classroom.jpg',
    tag: 'Academics',
    title: 'Digital Classrooms',
    desc: 'Experiential learning with digital classrooms and individual attention for every student.',
    position: 'center 5%',
  },
];

const Home = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const slideProgress = useMotionValue(0);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const goToSlide = (idx: number) => {
    const n = HERO_BANNERS.length;
    setActiveSlide(((idx % n) + n) % n);
    slideProgress.set(0);
  };

  // Autoplay: advance a progress value each frame (pausable mid-slide) and
  // move to the next slide when it fills. Uses a motion value, so the progress
  // bar animates without re-rendering the page every frame.
  useEffect(() => {
    if (isHeroPaused) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const next = slideProgress.get() + (now - last) / SLIDE_DURATION;
      last = now;
      if (next >= 1) {
        slideProgress.set(0);
        setActiveSlide((s) => (s + 1) % HERO_BANNERS.length);
      } else {
        slideProgress.set(next);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isHeroPaused, slideProgress]);

  // Preload the other slides so crossfades never show a blank frame
  useEffect(() => {
    HERO_BANNERS.forEach(({ url }) => { new Image().src = url; });
  }, []);

  const heroHighlights = [
    { label: 'Digital Classrooms', icon: Tv },
    { label: 'Science & Math Labs', icon: Calculator },
    { label: 'Dance & Yoga Hall', icon: Music },
    { label: 'School Bus', icon: Bus },
  ];

  const stats = [
    { label: 'Established', value: String(school.founded), icon: Sparkles },
    { label: 'Teaching Staff', value: `${facultyCount}`, icon: GraduationCap },
    { label: 'Campus Facilities', value: String(facilityNames.length), icon: Cpu },
    { label: 'Playgroup to', value: 'Grade X', icon: BookOpen },
  ];

  const highlights = [
    {
      title: "Education With Values",
      desc: "We believe in \"Education for life, not just for degrees.\" Alongside academics we instil self-discipline, social responsibility and patriotic values.",
      icon: ShieldCheck,
      color: "from-emerald-500/20 to-teal-500/10 text-emerald-600"
    },
    {
      title: "Why Choose Our Curriculum?",
      desc: "We follow the CBSE pattern with experiential learning and individual attention, aiming to develop global citizens for the 21st century.",
      icon: Compass,
      color: "from-blue-500/20 to-indigo-500/10 text-blue-600"
    },
    {
      title: "What Facilities Are Available?",
      desc: "Digital classrooms, an audio-video hall, computer, science and math labs, a library, a dance & yoga hall, purified drinking water and school buses.",
      icon: Cpu,
      color: "from-amber-500/20 to-orange-500/10 text-amber-600"
    }
  ];

  const facilities = [
    { name: 'Digital Class Rooms', desc: 'Digital teaching aids that make concepts visual and memorable.', icon: Tv },
    { name: 'Computer Lab', desc: 'Hands-on computer training for every grade.', icon: Monitor },
    { name: 'Science & Math Labs', desc: 'Practical, experiential learning of science and mathematics.', icon: Calculator },
    { name: 'Library', desc: 'Books and reference material to build a reading habit.', icon: Library },
    { name: 'Dance & Yoga Hall', desc: 'A dedicated space for dance, yoga and fitness.', icon: Music },
    { name: 'School Bus', desc: 'School bus service for students from Washim and nearby areas.', icon: Bus }
  ];

  const lowestFee = Math.min(...fees.map((f) => f.total.total)).toLocaleString('en-IN');
  const highestFee = Math.max(...fees.map((f) => f.total.total)).toLocaleString('en-IN');

  const faqData = [
    {
      q: "Is The World School affiliated with CBSE?",
      a: `Yes. The World School, Washim is affiliated with CBSE (Affiliation No. ${school.affiliationNo}, School Code ${school.schoolCode}).`
    },
    {
      q: "Which classes does the school offer?",
      a: "We teach from Playgroup and Sr. KG through Grade X, in four sections: Pre-Primary, Primary (I–IV), Middle (V–VIII) and Secondary (IX–X)."
    },
    {
      q: `What is the fee structure for ${feeYear}?`,
      a: `Annual fees range from ₹${lowestFee} (Playgroup – Sr. KG) to ₹${highestFee} (Grade IX – X), payable in two installments. A one-time admission fee of ₹${admissionFee.toLocaleString('en-IN')} applies to new admissions only. See the Admissions page for the full breakdown.`
    },
    {
      q: "Is school transport available?",
      a: `Yes, the school runs school buses. Please call the office on ${school.phones.office.display} for route and stop details.`
    },
    {
      q: "How can I contact the school?",
      a: `Call ${school.phones.landline.display} or ${school.phones.office.display}, email ${school.email}, or visit us at ${school.address.full}.`
    }
  ];


  return (
    <div className="flex flex-col overflow-x-hidden">
      
      {/* 1. Hero Banner: full-width photo slideshow */}
      <section
        className="relative min-h-[88vh] lg:min-h-screen flex items-center overflow-hidden bg-slate-950 pt-48 pb-28 sm:pt-40 lg:pt-44 lg:pb-36"
        aria-roledescription="carousel"
        aria-label="The World School highlights"
        onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) > 50) goToSlide(activeSlide + (dx < 0 ? 1 : -1));
        }}
      >
        {/* Background slides: crossfade + slow Ken Burns zoom */}
        <div className="absolute inset-0">
          <AnimatePresence initial={false}>
            <motion.div
              key={activeSlide}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            >
              <motion.img
                src={HERO_BANNERS[activeSlide].url}
                alt={HERO_BANNERS[activeSlide].title}
                className="w-full h-full object-cover"
                style={{ objectPosition: HERO_BANNERS[activeSlide].position }}
                initial={{ scale: prefersReducedMotion ? 1 : 1.04 }}
                animate={{ scale: prefersReducedMotion ? 1 : 1.14 }}
                transition={{ duration: SLIDE_DURATION / 1000 + 1.5, ease: 'linear' }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Readability overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-brand-blue/75 to-brand-blue/10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40"></div>
          <div
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'linear-gradient(to right, black, transparent 75%)',
              WebkitMaskImage: 'linear-gradient(to right, black, transparent 75%)',
            }}
          ></div>
          <div className="absolute -bottom-40 -left-40 w-[560px] h-[560px] rounded-full bg-brand-red/20 blur-3xl animate-pulse-subtle pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">

            {/* Left: heading, highlights and CTAs */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-brand-gold" />
                <span>Admissions Open</span>
                <span className="relative flex w-2 h-2 ml-1">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400"></span>
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-display font-black text-white leading-[1.05] drop-shadow-lg"
              >
                The World School, <br />
                <span className="relative inline-block bg-gradient-to-r from-rose-500 via-brand-red to-brand-gold bg-clip-text text-transparent pb-2">
                  Washim
                  <svg className="absolute -bottom-1 left-0 w-full h-3 text-brand-gold/60" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 5 Q 50 0 100 5 L 100 10 L 0 10 Z" fill="currentColor" />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg sm:text-xl font-display font-bold text-white/90"
              >
                CBSE Affiliated • Playgroup to Grade X
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed font-medium"
              >
                Quality education with values since {school.founded}. We nurture "The Worldlings" to be progressive, humble, patriotic and well-cultured citizens.
              </motion.p>

              {/* Highlight chips */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-wrap gap-2 max-w-xl pt-1"
              >
                {heroHighlights.map(({ label, icon: Icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/15 text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full"
                  >
                    <Icon className="w-4 h-4 text-brand-gold" />
                    {label}
                  </span>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 pt-3"
              >
                <Link
                  to="/admissions"
                  className="btn-shine w-full sm:w-auto bg-gradient-to-r from-brand-red to-rose-600 text-white px-8 py-4 rounded-xl font-bold text-base shadow-lg shadow-brand-red/30 hover:shadow-xl hover:shadow-brand-red/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-base transition-all flex items-center justify-center space-x-2 hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white text-white" />
                  <span>Book Campus Visit</span>
                </button>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-bold text-slate-300/80 uppercase tracking-widest pt-2"
              >
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />CBSE Affiliation</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />Aff. No. {school.affiliationNo}</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />School Code {school.schoolCode}</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />Since {school.founded}</span>
              </motion.div>
            </div>

            {/* Right: slide caption + controls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="lg:col-span-5 flex lg:justify-end"
            >
              <div
                className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 shadow-2xl"
                onMouseEnter={() => setIsHeroPaused(true)}
                onMouseLeave={() => setIsHeroPaused(false)}
                onFocus={() => setIsHeroPaused(true)}
                onBlur={() => setIsHeroPaused(false)}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-gold">
                    {HERO_BANNERS[activeSlide].tag}
                  </span>
                  <span className="font-display text-sm font-bold text-white/60 tabular-nums">
                    <span className="text-white text-lg">{String(activeSlide + 1).padStart(2, '0')}</span>
                    {' / '}
                    {String(HERO_BANNERS.length).padStart(2, '0')}
                  </span>
                </div>

                <div aria-live="polite" className="min-h-[76px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35 }}
                    >
                      <h2 className="font-display font-black text-lg sm:text-xl text-white leading-tight">
                        {HERO_BANNERS[activeSlide].title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                        {HERO_BANNERS[activeSlide].desc}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <div className="flex-1 flex gap-2">
                    {HERO_BANNERS.map((banner, idx) => (
                      <button
                        key={banner.url}
                        onClick={() => goToSlide(idx)}
                        aria-label={`Show slide ${idx + 1}: ${banner.title}`}
                        aria-current={idx === activeSlide}
                        className="flex-1 py-2 cursor-pointer"
                      >
                        <span className="block h-1 rounded-full bg-white/25 overflow-hidden">
                          <motion.span
                            className="block h-full w-full bg-white origin-left"
                            style={{ scaleX: idx === activeSlide ? slideProgress : idx < activeSlide ? 1 : 0 }}
                          />
                        </span>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => goToSlide(activeSlide - 1)}
                    aria-label="Previous slide"
                    className="w-9 h-9 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white hover:text-brand-blue flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => goToSlide(activeSlide + 1)}
                    aria-label="Next slide"
                    className="w-9 h-9 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white hover:text-brand-blue flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Stats card overlapping the hero's bottom edge */}
      <section className="relative z-20 -mt-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl shadow-slate-900/10 border border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-y-2 p-2">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-3 p-4 sm:p-5">
              <div className="w-11 h-11 shrink-0 rounded-xl bg-brand-blue/5 text-brand-blue flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black font-display text-brand-blue leading-none">{value}</div>
                <div className="text-[10px] sm:text-[11px] text-slate-500 font-bold uppercase tracking-wider mt-1">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Official links */}
      <section className="bg-white pt-8 px-4 sm:px-6 lg:px-8" aria-label="Official links">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-3">
          <a href={school.disclosureUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blue/90 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors">
            Mandatory Public Disclosure
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a href={school.socials.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:text-brand-red hover:border-brand-red/40 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors">
            Facebook
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a href={school.socials.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:text-brand-red hover:border-brand-red/40 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors">
            Instagram
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a href={school.socials.podarPrepFacebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:text-brand-red hover:border-brand-red/40 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors">
            Podar Prep Lakhala (Facebook)
            <ArrowUpRight className="w-4 h-4" />
          </a>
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
                    <span className="text-white text-[11px] font-black uppercase tracking-wider">ESTD {school.founded}</span>
                  </div>

                  {/* Verified pill */}
                  <div className="flex items-center space-x-1.5 bg-brand-red/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg shadow-brand-red/40 border border-white/10">
                    <span>✓</span>
                    <span>CBSE Verified</span>
                  </div>
                </div>

                {/* Floating left stat */}
                <div className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-3 py-3 text-center shadow-lg">
                  <p className="text-white font-black text-lg leading-none">{facultyCount}</p>
                  <p className="text-white/70 text-[9px] font-bold uppercase tracking-wider mt-1">Expert<br/>Teachers</p>
                </div>

                {/* Floating right stat */}
                <div className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-3 py-3 text-center shadow-lg">
                  <p className="text-white font-black text-lg leading-none">{new Date().getFullYear() - school.founded}+</p>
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
                        <p className="text-slate-400 text-[10px] mt-1 font-semibold">School Code {school.schoolCode}</p>
                      </div>

                      <div className="shrink-0 text-center">
                        <div className="bg-gradient-to-b from-brand-red to-rose-800 text-white font-black px-3.5 py-2.5 rounded-xl shadow-lg shadow-brand-red/40 leading-tight border border-white/10">
                          <p className="text-[9px] uppercase tracking-widest opacity-70">Aff. No.</p>
                          <p className="text-xs mt-0.5 tracking-wide">{school.affiliationNo}</p>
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
                At The World School, Washim, we believe education goes beyond standard textbooks. We strive to instill values, encourage analytical curiosity, and prepare students to face global challenges. Founded in 2010, we follow the CBSE pattern with experiential learning and individual attention, so that every child grows into a confident global citizen.
              </p>

              {/* Director Block */}
              <div className="border border-slate-200 bg-slate-50 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                <img
                  src="/Pankaj-Bajad-D.jpg"
                  alt="Mr. Pankaj W. Bajad, Director"
                  className="w-14 h-14 rounded-full object-cover object-top shrink-0 border-2 border-white shadow"
                />
                <div>
                  <blockquote className="text-slate-700 italic text-sm mb-1.5 font-medium leading-relaxed">
                    "Our aim is to nurture the leaders of tomorrow, giving every student the development and opportunities they need to thrive."
                  </blockquote>
                  <p className="text-xs font-black text-brand-blue">
                    Mr. Pankaj W. Bajad <span className="text-slate-500 font-normal">• Director</span>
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
              Our campus offers the facilities children need to learn by doing, inside and outside the classroom.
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

      {/* Campus Videos (YouTube) */}
      <VideoSection />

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
                Our students and school have been recognised for academics and sports, in Washim and across Maharashtra.
              </p>
              <div className="pt-4">
                <Link
                  to="/achievements"
                  className="inline-flex items-center space-x-2 text-brand-gold font-bold hover:text-amber-500 transition-colors text-sm"
                >
                  <span>View All Achievements</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                ...awards.map((a) => ({ title: a.title, desc: `${a.desc} (${a.place})`, metric: `${a.category} · ${a.date}` })),
                { title: "CBSE Affiliated", desc: `Affiliation No. ${school.affiliationNo}, School Code ${school.schoolCode}. Serving Washim since ${school.founded}.`, metric: `Est. ${school.founded}` }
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
              Meet the Directors and Principal who lead The World School, Washim.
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
                    {member.qualification && (
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <span className="text-white text-xs font-bold bg-brand-blue px-2.5 py-1 rounded-md">
                          {member.qualification}
                        </span>
                      </div>
                    )}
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

      {/* 6. Milestones & News */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <span className="text-brand-blue font-extrabold text-xs uppercase tracking-widest bg-brand-blue/5 px-3.5 py-1.5 rounded-full">
                Milestones & News
              </span>
              <h2 className="text-3xl font-display font-black text-slate-950">
                Our Journey So Far
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Key moments in our school's story. Follow our Facebook and YouTube pages for the latest notices and event photos.
              </p>
              <div className="pt-4">
                <Link
                  to="/events"
                  className="inline-flex items-center space-x-2 text-brand-red font-bold hover:text-red-700 transition-colors text-sm"
                >
                  <span>View Events & Updates</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {[
                ...awards.map((a) => ({ date: a.date, title: `${a.title}, ${a.place}`, tag: a.category, tagColor: a.category === 'Sports' ? 'bg-emerald-100 text-emerald-700' : a.category === 'Academic' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700' })),
                { date: String(school.founded), title: "The World School opens in Washim with pre-primary classes", tag: "Milestone", tagColor: "bg-rose-100 text-rose-700" }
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

      {/* 7. FAQ Accordion Section */}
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

      {/* 8. Pre-Footer Admissions CTA Panel */}
      <section className="py-16 bg-gradient-to-br from-brand-blue to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent)] pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-4">
            Ready to Give Your Child a Global Advantage?
          </h2>
          <p className="text-slate-200 text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            Fill out the quick inquiry form, call us on {school.phones.office.display}, or visit our campus on Sonkhas Road, Lakhala, Washim.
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
              Contact the School
            </Link>
          </div>
        </div>
      </section>

      {/* 9. School Tour Video Modal (State controlled) */}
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
                  Watch videos of our campus and school events on our YouTube channel, or visit us in person.
                </p>
                <div className="flex space-x-3">
                  <a
                    href={school.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-red hover:bg-brand-red/90 text-white font-bold text-xs px-5 py-2.5 rounded-lg transition-colors"
                  >
                    Watch on YouTube
                  </a>
                  <Link
                    to="/contact"
                    onClick={() => setIsVideoModalOpen(false)}
                    className="border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold text-xs px-5 py-2.5 rounded-lg transition-all"
                  >
                    Schedule Visit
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
