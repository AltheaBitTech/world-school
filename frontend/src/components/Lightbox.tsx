import { useEffect } from 'react';
import { Tag, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { GalleryPhoto } from '../data/gallery';

interface LightboxProps {
  photos: GalleryPhoto[];
  /** Index into `photos`, or null when closed */
  index: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}

const Lightbox = ({ photos, index, onClose, onStep }: LightboxProps) => {
  const isOpen = index !== null;

  // Keyboard: Esc closes, arrows navigate
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, onStep]);

  const selected = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-6 right-6 z-10 text-white hover:text-brand-red p-2 border border-slate-800 rounded-lg bg-slate-900/60 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); onStep(-1); }}
            aria-label="Previous image"
            className="absolute left-4 md:left-8 z-10 text-white bg-slate-950/60 md:bg-transparent hover:bg-white/10 p-3 rounded-full border border-white/10 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={e => e.stopPropagation()}
            className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative"
          >
            <div className="bg-slate-950 flex items-center justify-center relative">
              <img
                key={selected.id}
                src={selected.src}
                alt={selected.title}
                width={selected.width}
                height={selected.height}
                className="w-full h-auto max-h-[65vh] object-contain"
              />
              <span className="absolute top-4 left-4 text-[10px] text-slate-300 font-bold bg-slate-950/70 px-3 py-1.5 rounded-lg border border-slate-800">
                {index! + 1} / {photos.length}
              </span>
            </div>
            
            <div className="p-6 bg-slate-900 text-white">
              <div className="flex items-center space-x-2 text-brand-gold text-xs font-bold uppercase tracking-wider mb-2">
                <Tag className="w-3.5 h-3.5 mr-1" />
                <span>{selected.category}</span>
                {selected.date && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400 font-medium">{selected.date}</span>
                  </>
                )}
              </div>
              <h3 className="font-display font-black text-xl mb-2">
                {selected.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {selected.desc}
              </p>
            </div>
          </motion.div>

          <button
            onClick={(e) => { e.stopPropagation(); onStep(1); }}
            aria-label="Next image"
            className="absolute right-4 md:right-8 z-10 text-white bg-slate-950/60 md:bg-transparent hover:bg-white/10 p-3 rounded-full border border-white/10 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
