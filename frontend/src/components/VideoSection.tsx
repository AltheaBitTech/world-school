import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowUpRight } from 'lucide-react';
import { school, videos } from '../data/school';

// Click-to-load YouTube player: shows the thumbnail until the visitor presses play,
// so the page doesn't load YouTube's player scripts up front.
const VideoSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const active = videos[activeIdx];

  const select = (idx: number) => {
    setActiveIdx(idx);
    setIsPlaying(true);
  };

  if (videos.length === 0) return null;

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-brand-red font-extrabold text-xs uppercase tracking-widest bg-brand-red/5 px-3.5 py-1.5 rounded-full">
            Watch Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 mt-4">
            Life at The World School
          </h2>
          <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">
            Videos from our campus and school events, from our official YouTube channel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main player */}
          <div className="lg:col-span-8">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 shadow-xl border border-slate-200">
              {isPlaying ? (
                <iframe
                  key={active.id}
                  src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0`}
                  title={active.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              ) : (
                <button
                  onClick={() => setIsPlaying(true)}
                  className="group absolute inset-0 w-full h-full cursor-pointer"
                  aria-label={`Play video: ${active.title}`}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${active.id}/hqdefault.jpg`}
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/30 transition-colors" />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-brand-red text-white flex items-center justify-center shadow-2xl shadow-brand-red/40"
                  >
                    <Play className="w-8 h-8 fill-white ml-1" />
                  </motion.div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-left bg-gradient-to-t from-slate-950/90 to-transparent">
                    <p className="text-white font-display font-bold text-lg">{active.title}</p>
                    <p className="text-slate-300 text-xs font-semibold">{active.date}</p>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Playlist: scrolls inside the player's height on large screens */}
          <div className="lg:col-span-4 relative">
            <div className="flex flex-col gap-4 lg:absolute lg:inset-0">
              <div className="flex flex-col gap-3 max-h-96 lg:max-h-none lg:flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1">
                {videos.map((v, idx) => (
                  <button
                    key={v.id}
                    onClick={() => select(idx)}
                    className={`flex shrink-0 items-center gap-4 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      idx === activeIdx
                        ? 'bg-white border-brand-red/40 shadow-md'
                        : 'bg-white/60 border-slate-200 hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    <div className="relative w-32 aspect-video rounded-lg overflow-hidden shrink-0 bg-slate-200">
                      <img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" className="w-full h-full object-cover" loading="lazy" />
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20">
                        <Play className="w-5 h-5 fill-white text-white" />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-slate-900 line-clamp-2">{v.title}</p>
                      <p className="text-xs text-slate-500 font-semibold mt-1">{v.date}</p>
                    </div>
                  </button>
                ))}
              </div>

              <a
                href={school.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-900 text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <span>Visit Our YouTube Channel</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
