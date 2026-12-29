import { useState, useCallback } from 'react';
import { Trophy, BookOpen, Medal, MapPin, Calendar, Newspaper } from 'lucide-react';
import { Link } from 'react-router-dom';
import { awards } from '../data/school';
import { achievementImages } from '../data/achievements';
import Lightbox from '../components/Lightbox';

const sections = [
  { id: 'student', title: 'Student Achievements', desc: 'Our students in sports and cultural competitions.', icon: Medal },
  { id: 'news', title: 'In the News', desc: 'The World School in local newspapers.', icon: Newspaper },
] as const;

const Achievements = () => {
  const icons = { Academic: BookOpen, Sports: Medal, Recognition: Trophy } as const;
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setOpenIdx(null), []);
  const step = useCallback((delta: number) => {
    setOpenIdx((idx) => (idx === null ? idx : (idx + delta + achievementImages.length) % achievementImages.length));
  }, []);

  return (
    <div className="pt-32 md:pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4">Our Achievements</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Celebrating the awards and honours earned by our students and our school.
          </p>
        </div>
      </section>

      {/* Awards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {awards.map((award) => {
            const Icon = icons[award.category];
            return (
              <div key={award.title} className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-slate-50 text-brand-red rounded-xl border border-slate-100 shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider uppercase bg-brand-blue/5 text-brand-blue px-2.5 py-1 rounded-full">
                      {award.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold font-display text-slate-900 mb-3">{award.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">{award.desc}</p>
                </div>
                <div className="border-t border-slate-50 pt-4 mt-6 text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{award.date}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{award.place}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Posters and press clippings */}
        {sections.map(({ id, title, desc, icon: Icon }) => (
          <div key={id} className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white text-brand-red rounded-xl border border-slate-100 shadow-sm shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-display font-black text-slate-900">{title}</h2>
                <p className="text-slate-500 text-sm">{desc}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievementImages.map((img, idx) => img.section === id && (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setOpenIdx(idx)}
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all text-left cursor-pointer flex flex-col"
                >
                  {/* object-contain: posters and clippings must not be cropped */}
                  <img
                    src={img.thumb}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[3/2] object-contain bg-slate-100"
                  />
                  <span className="p-5 block">
                    <span className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold tracking-wider uppercase bg-brand-blue/5 text-brand-blue px-2.5 py-1 rounded-full">
                        {img.category}
                      </span>
                      {img.date && <span className="text-xs text-slate-400 font-semibold">{img.date}</span>}
                    </span>
                    <span className="block font-bold font-display text-slate-900 mb-1.5">{img.title}</span>
                    <span className="block text-slate-600 text-xs leading-relaxed">{img.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* CTA */}
        <div className="bg-slate-950 text-white rounded-3xl p-8 text-center max-w-3xl mx-auto border border-slate-900 shadow-xl">
          <h3 className="text-2xl font-display font-black mb-2">Want to Shape Your Child's Success?</h3>
          <p className="text-slate-400 text-xs max-w-md mx-auto mb-6">
            Give your child an education built on values, experiential learning and individual attention.
          </p>
          <Link
            to="/admissions"
            className="inline-block bg-brand-red hover:bg-brand-red/90 text-white font-bold text-xs px-6 py-3 rounded-lg shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
          >
            Inquire About Admissions
          </Link>
        </div>
      </section>

      <Lightbox photos={achievementImages} index={openIdx} onClose={closeLightbox} onStep={step} />

    </div>
  );
};

export default Achievements;
