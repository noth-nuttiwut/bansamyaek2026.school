"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import Image from 'next/image';
import { ITAGroup, ITAFile } from '@/types/ita';
import { getDisplayUrl } from '@/libs/utils';
import { useCarouselAutoplay } from '@/components/GeminiGen/Homepage/useCarouselAutoplay';


export default function HeroCarousel({ data }: { data: ITAGroup[] }) {
  const [images, setImages] = useState<ITAFile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        // รวบรวมรูปภาพจากทุกโฟลเดอร์มาไว้ใน Array เดียว
        let allImages: ITAFile[] = [];
        data.forEach(folder => {
          allImages = [...allImages, ...folder.files];
        });

        // สุ่มรูป (Shuffle) และตัดมาแค่ 12 รูป
        const shuffled = allImages
          .sort(() => 0.5 - Math.random())
          .slice(0, 12);

        setImages(shuffled);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch carousel images", err);
      }
    };
    fetchImages();
  }, [data]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  // Auto Play ทุกๆ 5 วินาที (pausable; off by default with prefers-reduced-motion)
  const { isPlaying, togglePlay, interactionHandlers } = useCarouselAutoplay(images.length, 5000, currentIndex, setCurrentIndex);

  if (loading || images.length === 0) {
    return <div className="w-full h-[500px] md:h-[600px] bg-slate-100 animate-pulse flex items-center justify-center text-slate-600">กำลังโหลดภาพกิจกรรม...</div>;
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="ภาพกิจกรรมโรงเรียนบ้านสามแยก"
      className="relative w-full h-[500px] md:h-[650px] overflow-hidden bg-slate-900 border-b-8 border-orange-600"
      {...interactionHandlers}
    >
      <MotionConfig reducedMotion="user">
        <div aria-live={isPlaying ? "off" : "polite"} aria-atomic="true">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              role="group"
              aria-roledescription="slide"
              aria-label={`ภาพที่ ${currentIndex + 1} จาก ${images.length}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              {/* Background Image with Ken Burns Effect (ค่อยๆ ขยาย) */}
              <motion.div
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 8 }}
                className="absolute inset-0"
              >
                <Image
                  src={getDisplayUrl(images[currentIndex].url)}
                  alt="ภาพกิจกรรมโรงเรียนบ้านสามแยก"
                  fill
                  className="object-cover opacity-70 object-center"
                  referrerPolicy="no-referrer"
                  priority={true}
                />
              </motion.div>

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
            </motion.div>
          </AnimatePresence>
        </div>
      </MotionConfig>

      {/* Navigation Indicators (24px tall hit area: WCAG 2.5.8) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrentIndex(i)}
            aria-label={`ไปที่ภาพที่ ${i + 1} จาก ${images.length}`}
            aria-current={i === currentIndex ? "true" : undefined}
            className="h-6 px-1 flex items-center group"
          >
            <span
              aria-hidden="true"
              className={`h-2 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-10 bg-orange-500' : 'w-2 bg-white/50 group-hover:bg-white/80'}`}
            />
          </button>
        ))}
      </div>

      {/* Pause / play */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "หยุดการเลื่อนภาพอัตโนมัติ" : "เล่นการเลื่อนภาพอัตโนมัติ"}
        className="absolute bottom-6 right-6 z-30 p-2.5 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/30 text-white rounded-xl transition-all"
      >
        {isPlaying ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
      </button>

      {/* Control Buttons */}
      <button type="button" onClick={prevSlide} aria-label="ภาพก่อนหน้า" className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-2xl transition-all hidden md:block">
        <ChevronLeft size={28} aria-hidden="true" />
      </button>
      <button type="button" onClick={nextSlide} aria-label="ภาพถัดไป" className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-2xl transition-all hidden md:block">
        <ChevronRight size={28} aria-hidden="true" />
      </button>
    </section>
  );
}
