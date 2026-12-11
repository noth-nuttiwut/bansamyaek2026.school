"use client";
import { useState } from 'react';
import { Play, BookOpen, ArrowLeft, Info } from 'lucide-react';
import { ElearningSubject, ElearningVideo } from '@/types/ita';
import { getEmbedUrl } from '@/lib/utils';
import { useLocale } from '@/components/i18n/useLocale';
import Link from 'next/link';

export interface subjectVideoProps {
  subjectData: ElearningSubject;
}

export default function MultiVideoPlayer({ subjectData }: subjectVideoProps) {
  // Hooks must run unconditionally, before any early return.
  // State สำหรับเก็บวิดีโอที่กำลังเล่นอยู่ (เริ่มต้นที่วิดีโอแรก)
  const { href } = useLocale();
  const [currentVideo, setCurrentVideo] = useState<ElearningVideo | undefined>(subjectData?.videos[0]);

  if (!subjectData) return <div className="p-20 text-center">ไม่พบวิชาที่ต้องการ</div>;
  if (!currentVideo) return <div className="p-20 text-center">ไม่พบวิดีโอที่ต้องการ</div>;

  // Lesson number comes from the list position (video ids are strings, so `id + 1` concatenated).
  const lessonNumber = subjectData.videos.findIndex((video) => video.id === currentVideo.id) + 1;

  return (
    <div className="min-h-screen bg-surface-sunken flex flex-col">
      {/* 🔝 Top Navigation Bar */}
      <nav className="bg-surface-raised border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <Link href={href('/e-learning')} className="p-2 hover:bg-surface-sunken rounded-full transition-colors text-fg-muted">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h2 className="text-lg font-bold text-fg leading-tight">{subjectData.subject}</h2>
            <p className="text-xs text-fg-muted">บทเรียนทั้งหมด {subjectData.videos.length} ตอน</p>
          </div>
        </div>
        <div className="hidden md:block">
           <span className="text-xs font-bold text-brand bg-brand-soft px-3 py-1.5 rounded-full border border-border">
             โรงเรียนบ้านสามแยก E-Learning
           </span>
        </div>
      </nav>
  
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        
        {/* 📺 Left Side: Video Player & Info */}
        <div className="flex-1 overflow-y-auto bg-surface-sunken">
          <div className="max-w-5xl mx-auto p-4 md:p-8">
            {/* Video Box */}
            <div className="relative aspect-video w-full rounded-3xl overflow-hidden bg-black shadow-2xl border border-white">
              <iframe
                key={currentVideo.id} // ใส่ key เพื่อให้ iframe โหลดใหม่เมื่อเปลี่ยนวิดีโอ
                src={getEmbedUrl(currentVideo.url)}
                title={`วิดีโอบทเรียน: ${currentVideo.name}`}
                className="absolute inset-0 w-full h-full"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
  
            {/* Video Details */}
            <div className="mt-8 bg-surface-raised p-8 rounded-2xl shadow-sm border border-border">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-fg">
                    {currentVideo.name}
                  </h1>
                  <div className="flex items-center gap-4 mt-3 text-fg-muted text-sm font-medium">
                    <span className="flex items-center gap-1.5"><BookOpen size={16} className="text-brand" /> {subjectData.subject}</span>
                    <span className="flex items-center gap-1.5"><Info size={16} className="text-brand" /> บทเรียนที่ {lessonNumber}</span>
                  </div>
                </div>
              </div>
              <hr className="my-8 border-border" />
              <div className="bg-surface-sunken p-6 rounded-2xl border-l-4 border-brand">
                <p className="text-fg-muted leading-relaxed whitespace-pre-wrap font-light">
                  {currentVideo.description}
                </p>
              </div>
            </div>
          </div>
        </div>
  
        {/* 📜 Right Side: Sidebar Playlist */}
        <div className="w-full lg:w-[400px] bg-surface-raised border-l border-border overflow-y-auto h-[500px] lg:h-auto">
          <div className="p-6 border-b border-border sticky top-0 bg-surface-raised z-10">
            <h3 className="text-lg font-bold text-fg flex items-center gap-2">
              <Play size={18} className="fill-current text-brand" aria-hidden="true" /> รายการบทเรียน
            </h3>
          </div>
          
          <div className="divide-y divide-border">
            {subjectData.videos.map((vid, index) => (
              <button
                key={vid.id}
                onClick={() => {
                  setCurrentVideo(vid);
                  window.scrollTo({ top: 0, behavior: 'smooth' }); // เลื่อนขึ้นบนมือถือ
                }}
                className={`w-full text-left p-5 flex gap-4 transition-all hover:bg-brand-soft group ${
                  currentVideo.id === vid.id ? "bg-brand-soft/80 border-l-4 border-brand" : ""
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 font-bold transition-colors ${
                  currentVideo.id === vid.id 
                    ? "bg-primary text-primary-fg" 
                    : "bg-surface-sunken text-fg-muted group-hover:bg-brand-soft group-hover:text-brand"
                }`}>
                  {index + 1}
                </div>
                <div className="min-w-0">
                  <h4 className={`text-sm font-bold truncate ${
                    currentVideo.id === vid.id ? "text-brand" : "text-fg"
                  }`}>
                    {vid.name}
                  </h4>
                  <p className="text-xs text-fg-muted mt-1 flex items-center gap-1 font-medium">
                    คลิกเพื่อเล่นวิดีโอ
                  </p>
                </div>
                {currentVideo.id === vid.id && (
                  <div className="ml-auto self-center">
                    <div className="flex gap-1">
                      <span className="w-1 h-3 bg-primary animate-[bounce_1s_infinite]"></span>
                      <span className="w-1 h-3 bg-primary animate-[bounce_1.2s_infinite]"></span>
                      <span className="w-1 h-3 bg-primary animate-[bounce_0.8s_infinite]"></span>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
  
      </div>
    </div>
  );
}