import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
} from '../data/gallery';

export const GalleryPage: React.FC = () => {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredItems =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const featuredHighlights = GALLERY_ITEMS.slice(0, 5);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, filteredItems.length]);

  const activeLightboxItem =
    lightboxIdx !== null ? filteredItems[lightboxIdx] ?? null : null;

  return (
    <>
      <PageMeta
        title="Gallery & Club Culture"
        description="Authentic photographs from 180DC IIT (ISM) Dhanbad's Season 1 orientation, training workshops, Delhi Summit 2025, national case competitions, and campus life."
      />

      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Memories &amp; Milestones · IIT (ISM) Dhanbad
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
              Chapter culture,{' '}
              <span className="italic text-brand-lime">
                summits &amp; campus milestones.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Original moments from across our chapter—capturing campus orientation, practitioner workshops, national case finals, and the Delhi Summit.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Moment Carousel */}
      <section className="border-b border-forest/15 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widestCaps text-forest">
              Featured Moments Carousel
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous featured moment"
                onClick={() =>
                  setCarouselIdx(
                    (i) =>
                      (i - 1 + featuredHighlights.length) %
                      featuredHighlights.length
                  )
                }
                className="border border-forest/20 p-2 text-charcoal hover:bg-forest hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next featured moment"
                onClick={() =>
                  setCarouselIdx((i) => (i + 1) % featuredHighlights.length)
                }
                className="border border-forest/20 p-2 text-charcoal hover:bg-forest hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid border border-forest/15 bg-paper lg:grid-cols-12">
            <div className="relative h-72 overflow-hidden bg-charcoal sm:h-96 lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.img
                  key={featuredHighlights[carouselIdx].id}
                  src={featuredHighlights[carouselIdx].src}
                  alt={featuredHighlights[carouselIdx].title}
                  initial={{ opacity: 0.3 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.28 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                  {featuredHighlights[carouselIdx].category}
                </div>
                <h2 className="mt-2 font-serif text-2xl font-medium text-charcoal sm:text-3xl">
                  {featuredHighlights[carouselIdx].title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                  {featuredHighlights[carouselIdx].caption}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-forest/10 pt-4 text-xs text-charcoal-subtle">
                <span>{featuredHighlights[carouselIdx].category}</span>
                <span>
                  0{carouselIdx + 1} / 0{featuredHighlights.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Masonry Archive */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 border-b border-forest/15 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-charcoal">
                Complete Chapter Photo Archive
              </h2>
              <p className="mt-1 text-xs text-charcoal-muted">
                Click any photograph to open the full-resolution lightbox view.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 border border-forest/20 bg-white p-1">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                    category === cat
                      ? 'bg-forest text-white'
                      : 'text-charcoal hover:text-forest'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* CSS Columns Masonry */}
          <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className="group break-inside-avoid overflow-hidden border border-forest/15 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="relative block w-full overflow-hidden bg-charcoal text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                  aria-label={`Open ${item.title} in lightbox`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center bg-charcoal/70 text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="p-4">
                  <div className="font-mono text-[10px] uppercase tracking-widestCaps text-forest">
                    {item.category}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-charcoal">
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border border-white/15 bg-forest-deep text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
                <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
                  {activeLightboxItem.category} · {lightboxIdx + 1} /{' '}
                  {filteredItems.length}
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="border border-white/20 p-1.5 text-white hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex max-h-[65vh] items-center justify-center bg-black/50 p-4">
                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.title}
                  className="max-h-[60vh] w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + filteredItems.length) %
                        filteredItems.length
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 border border-white/25 bg-charcoal/80 p-2 text-white hover:bg-forest"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % filteredItems.length)
                  }
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 border border-white/25 bg-charcoal/80 p-2 text-white hover:bg-forest"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="border-t border-white/15 p-5">
                <h3 className="font-serif text-xl font-medium">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-white/80">
                  {activeLightboxItem.caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
