import { useState } from 'react';
import { Camera, Calendar, Tag, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Eagerly import assets from src/assets only (public directory assets are referenced as URLs)
const images = import.meta.glob<{ default: string }>([
  '../assets/gallary-*',
  '../assets/gallery-*',
  '../assets/gallary_*',
  '../assets/gallery_*',
], { eager: true });

// Define hand-coded rich metadata map for known IDs
const knownMetadata: Record<number, { title: string; category: string; date: string; desc: string }> = {
  1: { title: "Cultural Dance Performance", category: "Annual Day", date: "Dec 2025", desc: "Students performing traditional folk dances during the annual day cultural showcase." },
  2: { title: "100m Sprint Finals", category: "Sports Day", date: "Jan 2026", desc: "Final heat of the senior boys 100-meter dash competition." },
  3: { title: "Smart Irrigation Model", category: "Science Exhibition", date: "Feb 2026", desc: "Grade VIII students explaining their soil-moisture sensor project." },
  4: { title: "Microscope Observation", category: "Classroom Activities", date: "Mar 2026", desc: "Practical biology class studying cell structure in onion peels." },
  5: { title: "Line Follower Contest", category: "Robotics", date: "Jan 2026", desc: "Autonomous bots constructed by the STEM club completing the obstacle route." },
  6: { title: "Visit to Historical Fort", category: "Field Trips", date: "Nov 2025", desc: "Social science study trip exploring local heritage architecture." },
  7: { title: "Senior Class Graduation", category: "Graduation Ceremony", date: "Apr 2026", desc: "Grade X students receiving their secondary course completion certificates." },
  8: { title: "Relay Race Trophy Winners", category: "Sports Day", date: "Jan 2026", desc: "Blue house team celebrating victory at the athletic relay event." },
  9: { title: "Thermodynamics Display", category: "Science Exhibition", date: "Feb 2026", desc: "Model presenting heat transfer systems and thermal insulation." },
  10: { title: "Chemistry Lab Titration", category: "Classroom Activities", date: "Mar 2026", desc: "Secondary students learning chemical volume calculations." },
  11: { title: "Arduino Robotic Arms", category: "Robotics", date: "Feb 2026", desc: "Demonstration of modular claw bots programmed to sort object boxes." },
  12: { title: "Botanical Garden Excursion", category: "Field Trips", date: "Oct 2025", desc: "Observing biodiversity and local plant species on a field project." },
  13: { title: "Robotic Soccer Match", category: "Robotics", date: "Mar 2026", desc: "STEM club testing their autonomous mobile robots on the play-field." },
  14: { title: "Art and Poster Making", category: "Classroom Activities", date: "Oct 2025", desc: "Fine arts workshop promoting ecological awareness and clean energy concepts." },
  15: { title: "Tug of War Champions", category: "Sports Day", date: "Jan 2026", desc: "Inter-house athletic competition demonstrating teamwork and physical grit." },
  16: { title: "Drama Performance", category: "Annual Day", date: "Dec 2025", desc: "Students performing a historical theatre play during the annual celebration." },
  19: { title: "Science Lab Experiment", category: "Classroom Activities", date: "Mar 2026", desc: "Secondary students performing volumetric acid-base titration in chemistry lab." },
  20: { title: "Annual Cultural Dance", category: "Annual Day", date: "Dec 2025", desc: "Graceful classical performance by junior grade students on stage." },
  21: { title: "Basketball Tournament", category: "Sports Day", date: "Jan 2026", desc: "Intense finals match between the school Red and Gold house teams." },
  22: { title: "Robotics Workshop", category: "Robotics", date: "Feb 2026", desc: "Hands-on training session on circuit building, microcontrollers, and IoT." },
  23: { title: "Field Trip to Planetarium", category: "Field Trips", date: "Nov 2025", desc: "Primary students learning about solar system and cosmic objects." },
  24: { title: "Science Exhibition Presentation", category: "Science Exhibition", date: "Feb 2026", desc: "Working prototype of solar energy generation models designed by students." },
  26: { title: "Graduation Cap Toss", category: "Graduation Ceremony", date: "Apr 2026", desc: "Joyous celebration as senior grade students toss their caps upon graduation." },
  27: { title: "Art and Craft Exhibition", category: "Annual Day", date: "Dec 2025", desc: "Display of student paintings, sculptures, and handmade origami works." },
  28: { title: "Football Finals", category: "Sports Day", date: "Jan 2026", desc: "Stunning goal during the inter-school football tournament finals match." },
  29: { title: "Computer Programming Lab", category: "Classroom Activities", date: "Mar 2026", desc: "Students learning logic coding and introductory Python algorithms." },
  30: { title: "Robo-Soccer Competition", category: "Robotics", date: "Feb 2026", desc: "Customized robotic vehicles competing in control and defense drills." }
};

interface PhotoItem {
  id: number;
  title: string;
  category: string;
  date: string;
  desc: string;
  url: string;
}

// Public gallery image IDs (files in /public/gallery-XX.jpg)
const publicGalleryIds = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,20,21,22,23,24,26,27,28,29,30];

const buildDynamicPhotos = (): PhotoItem[] => {
  const list: PhotoItem[] = [];
  const processedIds = new Set<number>();

  // Add images from src/assets (imported via glob)
  Object.entries(images).forEach(([key, val]) => {
    const parts = key.split('/');
    const filename = parts[parts.length - 1];
    const match = filename.match(/(?:gallery|gallary)[-_](\d+)/i);
    
    if (match) {
      const id = parseInt(match[1], 10);
      if (!processedIds.has(id)) {
        processedIds.add(id);
        
        const metadata = knownMetadata[id] || {
          title: `School Activity ${id}`,
          category: "Classroom Activities",
          date: "2026",
          desc: "Students participating in co-curricular activities and campus events."
        };

        list.push({
          id,
          title: metadata.title,
          category: metadata.category,
          date: metadata.date,
          desc: metadata.desc,
          url: val.default
        });
      }
    }
  });

  // Add images from /public directory using static URL strings
  publicGalleryIds.forEach((id) => {
    if (!processedIds.has(id)) {
      processedIds.add(id);
      const filename = `gallery-${String(id).padStart(2, '0')}.jpg`;
      const metadata = knownMetadata[id] || {
        title: `School Activity ${id}`,
        category: "Classroom Activities",
        date: "2026",
        desc: "Students participating in co-curricular activities and campus events."
      };

      list.push({
        id,
        title: metadata.title,
        category: metadata.category,
        date: metadata.date,
        desc: metadata.desc,
        url: `/${filename}`
      });
    }
  });

  return list.sort((a, b) => a.id - b.id);
};

const photos = buildDynamicPhotos();

const categories = [
  'All',
  'Annual Day',
  'Sports Day',
  'Science Exhibition',
  'Classroom Activities',
  'Robotics',
  'Field Trips',
  'Graduation Ceremony'
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);

  const filteredPhotos = activeCategory === 'All'
    ? photos
    : photos.filter(p => p.category === activeCategory);

  const openLightbox = (photoId: number) => {
    const idx = photos.findIndex(p => p.id === photoId);
    setSelectedPhotoIdx(idx);
  };

  const closeLightbox = () => {
    setSelectedPhotoIdx(null);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIdx !== null) {
      setSelectedPhotoIdx((selectedPhotoIdx + 1) % photos.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIdx !== null) {
      setSelectedPhotoIdx((selectedPhotoIdx - 1 + photos.length) % photos.length);
    }
  };

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-display font-black mb-4 mt-4">School Gallery</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Capturing milestones, scientific projects, athletic trophies, and daily learning activities.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 border cursor-pointer ${
                activeCategory === cat
                  ? 'bg-slate-950 text-white border-slate-950 shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border-slate-200'
              }`}
            >
              {cat}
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
                  {p.url && (
                    <img 
                      src={p.url} 
                      alt={p.title} 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0"
                    />
                  )}
                  {/* Dark overlay to ensure text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent z-5"></div>
                  
                  <div className="absolute inset-0 bg-brand-blue/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs z-10">
                    <Eye className="w-8 h-8 text-white scale-90 group-hover:scale-100 transition-transform duration-300" />
                  </div>
                  
                  <div className="flex justify-between items-start z-10">
                    <span className="text-[10px] font-bold tracking-widest uppercase bg-brand-red text-white px-2 py-0.5 rounded-md">
                      {p.category}
                    </span>
                    <span className="text-[10px] text-slate-300 bg-slate-950/70 backdrop-blur-xs px-2.5 py-1 rounded-md flex items-center">
                      <Calendar className="w-3 h-3 mr-1" /> {p.date}
                    </span>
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

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhotoIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white hover:text-brand-red p-2 border border-slate-800 rounded-lg bg-slate-900/60 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={showPrev}
              className="absolute left-4 md:left-8 text-white hover:bg-white/10 p-3 rounded-full border border-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative"
            >
              <div className="aspect-video bg-gradient-to-tr from-slate-900 to-slate-900 flex items-center justify-center relative overflow-hidden">
                {photos[selectedPhotoIdx].url ? (
                  <img 
                    src={photos[selectedPhotoIdx].url} 
                    alt={photos[selectedPhotoIdx].title} 
                    className="w-full h-full object-cover z-0"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-white p-8">
                    <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center text-white border border-white/10 animate-float mb-4">
                      <Camera className="w-10 h-10 text-brand-gold" />
                    </div>
                  </div>
                )}
                {/* Visual shade overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent z-5 pointer-events-none"></div>
                <span className="absolute bottom-4 left-4 text-[10px] text-slate-400 font-bold bg-slate-950/60 px-3 py-1.5 rounded-lg border border-slate-800 z-10">
                  {photos[selectedPhotoIdx].category} • Washim Campus
                </span>
              </div>
              
              <div className="p-6 bg-slate-900 text-white">
                <div className="flex items-center space-x-2 text-brand-gold text-xs font-bold uppercase tracking-wider mb-2">
                  <Tag className="w-3.5 h-3.5 mr-1" />
                  <span>{photos[selectedPhotoIdx].category}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400 font-medium">{photos[selectedPhotoIdx].date}</span>
                </div>
                <h3 className="font-display font-black text-xl mb-2">
                  {photos[selectedPhotoIdx].title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {photos[selectedPhotoIdx].desc}
                </p>
              </div>
            </motion.div>

            <button
              onClick={showNext}
              className="absolute right-4 md:right-8 text-white hover:bg-white/10 p-3 rounded-full border border-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Gallery;
