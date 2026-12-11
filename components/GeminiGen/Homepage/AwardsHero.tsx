"use client";
import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Calendar, Pause, Play } from 'lucide-react';
import { useCarouselAutoplay } from '@/components/GeminiGen/Homepage/useCarouselAutoplay';

export interface AwardsHeroProps {
  images: { src: string; alt: string; title: string; date: string }[];
}


const AwardsHero = ({ images }: AwardsHeroProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // สลับภาพอัตโนมัติทุก 6 วินาที (pausable; off by default with prefers-reduced-motion)
  const { isPlaying, togglePlay, interactionHandlers } = useCarouselAutoplay(images.length, 6000, currentIndex, setCurrentIndex);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="ผลงานและรางวัล"
      className="relative w-full h-[40vh] lg:h-[50vh] overflow-hidden bg-gradient-to-b from-navy-50 via-navy-200 to-navy-50 dark:from-navy-950 dark:via-navy-900 dark:to-navy-950"
      {...interactionHandlers}
    >
      {/* 🖼️ ภาพพื้นหลัง (Main Image) */}
      <div aria-live={isPlaying ? "off" : "polite"}>
      {images.map((img, index) => (
        <div
          key={index}
          role="group"
          aria-roledescription="slide"
          aria-label={`ภาพที่ ${index + 1} จาก ${images.length}`}
          aria-hidden={index !== currentIndex}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            quality={60}
            referrerPolicy="no-referrer"
            className={`object-contain object-center transition-transform duration-[6500ms] ease-out 
                  ${index === currentIndex ? "scale-100" : "scale-110"}
                  bg-black/10 object-center`}
          />

        </div>
      ))}
      </div>

      {/* 📝 ส่วนเนื้อหา (Content Overlay): only when a date is available */}
      {images[currentIndex].date && (
        <div className="absolute bottom-0 left-0 w-full z-20 p-8 lg:p-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-pink-300 font-bold tracking-widest uppercase text-sm">
                <Calendar size={18} aria-hidden="true" />
                <span>{images[currentIndex].date}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 🕹️ ปุ่มลูกศร (Navigation) */}
      <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-6 z-30 pointer-events-none">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="ภาพก่อนหน้า"
          className="p-4 rounded-full bg-black/30 border border-white/30 text-white backdrop-blur-md hover:bg-black/50 transition-all pointer-events-auto"
        >
          <ChevronLeft size={32} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="ภาพถัดไป"
          className="p-4 rounded-full bg-black/30 border border-white/30 text-white backdrop-blur-md hover:bg-black/50 transition-all pointer-events-auto"
        >
          <ChevronRight size={32} aria-hidden="true" />
        </button>
      </div>

      {/* 🔢 ตัวบอกตำแหน่ง (Indicators, 24px tall hit area) + pause/play */}
      <div className="absolute bottom-8 right-8 z-30 flex items-center gap-2">
        <div className="flex items-center">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`ไปที่ภาพที่ ${index + 1} จาก ${images.length}`}
              aria-current={index === currentIndex ? "true" : undefined}
              className="h-6 px-1 flex items-center group"
            >
              <span
                aria-hidden="true"
                className={`transition-all duration-500 rounded-full ${
                  index === currentIndex
                  ? "w-12 h-3 bg-pink-500"
                  : "w-3 h-3 bg-navy-900/30 group-hover:bg-navy-900/50 dark:bg-white/40 dark:group-hover:bg-white/60"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "หยุดการเลื่อนภาพอัตโนมัติ" : "เล่นการเลื่อนภาพอัตโนมัติ"}
          className="p-2 bg-black/40 hover:bg-black/60 border border-white/30 text-white rounded-xl transition-all"
        >
          {isPlaying ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
};

export default AwardsHero;
