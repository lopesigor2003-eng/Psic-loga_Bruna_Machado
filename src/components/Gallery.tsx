/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { OFFICE_PHOTOS } from '../types';

export default function Gallery() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const handleNextPhoto = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % OFFICE_PHOTOS.length);
  }, []);

  const handlePrevPhoto = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + OFFICE_PHOTOS.length) % OFFICE_PHOTOS.length);
  }, []);

  // Auto-play interval of 7 seconds (7000ms), resetting on index change
  useEffect(() => {
    const timer = setInterval(() => {
      handleNextPhoto();
    }, 7000);
    return () => clearInterval(timer);
  }, [currentSlide, handleNextPhoto]);

  // Lightbox navigation
  const handleLightboxNext = () => {
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % OFFICE_PHOTOS.length);
    }
  };

  const handleLightboxPrev = () => {
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + OFFICE_PHOTOS.length) % OFFICE_PHOTOS.length);
    }
  };

  return (
    <section
      id="galeria"
      className="py-16 bg-gradient-to-br from-white via-warm-cream/30 to-white relative overflow-hidden"
    >
      {/* Grid Lines Accent */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-stone-800/5 pointer-events-none" />
      <div className="absolute top-0 left-3/4 w-[1px] h-full bg-stone-800/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto border border-stone-800/10 bg-warm-cream/30 p-2 sm:p-4 group">
          {/* Main Slide Area */}
          <div className="relative h-[350px] sm:h-[480px] md:h-[580px] overflow-hidden flex items-center justify-center bg-white border border-stone-800/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.01 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full p-2 flex items-center justify-center relative cursor-pointer group/slide"
                onClick={() => setSelectedPhotoIndex(currentSlide)}
              >
                <img
                  src={OFFICE_PHOTOS[currentSlide].url}
                  alt={OFFICE_PHOTOS[currentSlide].alt}
                  className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-700 group-hover/slide:scale-[1.01]"
                  loading="lazy"
                />
                
                {/* Overlay with expand instruction */}
                <div className="absolute inset-0 bg-stone-800/0 hover:bg-stone-800/5 transition-colors duration-300 flex items-center justify-center">
                  <span className="font-sans text-xs font-bold uppercase tracking-widest text-white bg-stone-800/90 border border-white/10 px-4 py-2.5 rounded-none opacity-0 group-hover/slide:opacity-100 transition-opacity duration-300 flex items-center gap-2">
                    <Maximize2 className="w-4 h-4" /> Ampliar Imagem
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Left Control */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevPhoto();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-stone-800 hover:text-rose-pastel border border-stone-800/10 p-2 sm:p-3 transition-colors duration-200 focus:outline-none z-10"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Right Control */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNextPhoto();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-stone-800 hover:text-rose-pastel border border-stone-800/10 p-2 sm:p-3 transition-colors duration-200 focus:outline-none z-10"
              aria-label="Próxima foto"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Slide Counter Overlay */}
            <div className="absolute bottom-4 right-4 bg-stone-800/80 backdrop-blur-sm border border-white/10 px-3 py-1 text-white text-[10px] sm:text-xs font-mono tracking-widest uppercase">
              0{currentSlide + 1} / 0{OFFICE_PHOTOS.length}
            </div>
          </div>

          {/* Active Description text */}
          <div className="mt-4 text-center px-4">
            <p className="font-sans text-xs sm:text-sm text-stone-600 font-medium">
              {OFFICE_PHOTOS[currentSlide].alt}
            </p>
          </div>

          {/* Bullet Dash Indicators */}
          <div className="flex justify-center gap-2.5 mt-5">
            {OFFICE_PHOTOS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1 transition-all duration-500 rounded-none ${
                  currentSlide === idx ? 'w-10 bg-rose-pastel' : 'w-3 bg-stone-800/10 hover:bg-stone-800/30'
                }`}
                aria-label={`Ir para foto ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox / Modal de Ampliação de Imagens */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-800/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Visualizador de fotos em tela cheia"
          >
            {/* Fechar ao clicar no background */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedPhotoIndex(null)} />

            <div className="relative max-w-4xl max-h-[85vh] w-full flex flex-col items-center">
              {/* Botões Superiores */}
              <button
                onClick={() => setSelectedPhotoIndex(null)}
                className="absolute top-[-44px] right-2 text-white hover:text-rose-pastel bg-white/10 hover:bg-white/20 p-2.5 rounded-none focus:outline-none transition-colors border border-white/15"
                aria-label="Fechar visualizador"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Imagem Principal */}
              <motion.img
                key={selectedPhotoIndex}
                initial={{ scale: 0.98, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.98, opacity: 0 }}
                transition={{ duration: 0.35 }}
                src={OFFICE_PHOTOS[selectedPhotoIndex].url}
                alt={OFFICE_PHOTOS[selectedPhotoIndex].alt}
                className="w-full h-full max-h-[75vh] object-contain rounded-none border border-white/10 shadow-2xl relative z-10"
              />

              {/* Descrição */}
              <p className="font-sans text-xs sm:text-sm text-white text-center mt-4 bg-stone-800/80 border border-white/10 px-4 py-2.5 rounded-none max-w-xl relative z-10">
                {OFFICE_PHOTOS[selectedPhotoIndex].alt}
              </p>

              {/* Navegação */}
              <button
                onClick={handleLightboxPrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 p-3 rounded-none border border-white/15 focus:outline-none z-20"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={handleLightboxNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 p-3 rounded-none border border-white/15 focus:outline-none z-20"
                aria-label="Próxima foto"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
