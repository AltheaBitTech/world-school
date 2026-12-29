import { useState, useCallback } from 'react';
import { Camera, Calendar, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryPhotos as photos, galleryCategories } from '../data/gallery';
import Lightbox from '../components/Lightbox';

const categories = ['All', ...galleryCategories];
const countFor = (cat: string) => (cat === 'All' ? photos.length : photos.filter((p) => p.category === cat).length);

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);

  const filteredPhotos = activeCategory === 'All'
    ? photos
    : photos.filter(p => p.category === activeCategory);

  // Lightbox index is into filteredPhotos, so arrows stay within the chosen category.
  const openLightbox = (photoId: number) => {
    setSelectedPhotoIdx(filteredPhotos.findIndex(p => p.id === photoId));
  };

  const closeLightbox = useCallback(() => setSelectedPhotoIdx(null), []);

  const step = useCallback((delta: number) => {
    setSelectedPhotoIdx((idx) =>
      idx === null ? idx : (idx + delta + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  return (
    <div className="pt-32 md:pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4 mt-4">School Gallery</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Moments from Annual Day, sports meets, celebrations and everyday life on our campus in Washim.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setSelectedPhotoIdx(null); }}
              className={`px-4.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 border cursor-pointer ${
                activeCategory === cat
                  ? 'bg-slate-950 text-white border-slate-950 shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border-slate-200'
              }`}
            >
              {cat}
              <span className="ml-1.5 text-[10px] text-slate-400">{countFor(cat)}</span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map(p => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                onClick={() => openLightbox(p.id)}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="aspect-[4/3] bg-gradient-to-tr from-slate-900 to-slate-950 flex flex-col justify-between p-4 relative overflow-hidden text-white">
                  {/* Image Background */}
                  <img
                    src={p.thumb}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0"
                  />
                  {/* Dark overlay to ensure text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent z-5"></div>
                  
                  <div className="absolute inset-0 bg-brand-blue/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs z-10">
                    <Eye className="w-8 h-8 text-white scale-90 group-hover:scale-100 transition-transform duration-300" />
                  </div>
                  
                  <div className="flex justify-between items-start z-10">
                    <span className="text-[10px] font-bold tracking-widest uppercase bg-brand-red text-white px-2 py-0.5 rounded-md">
                      {p.category}
                    </span>
                    {p.date && (
                      <span className="text-[10px] text-slate-300 bg-slate-950/70 backdrop-blur-xs px-2.5 py-1 rounded-md flex items-center">
                        <Calendar className="w-3 h-3 mr-1" /> {p.date}
                      </span>
                    )}
                  </div>
                  
                  <div className="z-10 mt-auto">
                    <h4 className="font-display font-bold text-sm text-white">{p.title}</h4>
                    <p className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">{p.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPhotos.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 max-w-sm mx-auto shadow-sm">
            <Camera className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h4 className="font-bold text-slate-900">No photos found</h4>
            <p className="text-slate-400 text-xs mt-1">Check back later for updates under this filter.</p>
          </div>
        )}
      </section>

      <Lightbox photos={filteredPhotos} index={selectedPhotoIdx} onClose={closeLightbox} onStep={step} />

    </div>
  );
};

export default Gallery;
