import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Camera } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/detailingData';

const CATEGORIES: GalleryCategory[] = [
  'Wszystkie',
  'Reflektory',
  'Lakier i nadwozie',
  'Felgi',
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('Wszystkie');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const items =
    activeCategory === 'Wszystkie'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="efekty" className="py-16 sm:py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B52]">
              <Camera className="w-4 h-4" />
              Efekty prac / Galeria
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">
              Rzeczywiste realizacje z galerii studia
            </h2>
            <p className="mt-2 text-sm text-[#9CA3AF] max-w-xl">
              Wybrane zdjęcia z publicznej wizytówki studia w Google Maps. Po potwierdzeniu wdrożenia możemy dodać kolejne ujęcia w pełnej rozdzielczości.
            </p>
          </motion.div>

          {/* Animated filter tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#121418] border border-white/10">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active ? 'text-[#0A0B0D]' : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="detailingGalleryTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#D99B52]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightboxItem(item)}
                className="group bg-[#121418] rounded-2xl border border-white/10 overflow-hidden hover:border-[#D99B52]/50 transition-colors cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181B21]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D]/80 via-[#0A0B0D]/15 to-transparent" />
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0A0B0D]/75 border border-white/15 text-white flex items-center justify-center group-hover:bg-[#D99B52] group-hover:text-[#0A0B0D] transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D99B52]">
                      {item.category}
                    </span>
                    <h3 className="mt-1 text-base sm:text-lg font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#121418] rounded-2xl max-w-3xl w-full overflow-hidden border border-white/15 shadow-2xl"
            >
              <div className="relative aspect-[4/3] w-full bg-[#181B21]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Zamknij podgląd"
                  onClick={() => setLightboxItem(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0A0B0D]/80 border border-white/20 hover:bg-[#D99B52] hover:text-[#0A0B0D] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D99B52]">
                  {lightboxItem.category}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                  {lightboxItem.title}
                </h3>
                <p className="mt-2 text-sm text-[#9CA3AF]">{lightboxItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
