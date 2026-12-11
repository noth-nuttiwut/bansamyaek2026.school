
"use client";
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Monitor } from 'lucide-react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/useLocale';

// Pinned Ruffle release + Subresource Integrity hash (verified against the npm registry tarball).
// To upgrade: change the version, then recompute the hash of ruffle.js:
//   openssl dgst -sha384 -binary ruffle.js | openssl base64 -A
const RUFFLE_SRC = "https://unpkg.com/@ruffle-rs/ruffle@0.8.0/ruffle.js";
const RUFFLE_SRI = "sha384-QkUl27FYChnBloiwoEpIU1b1xXHyCq62i6CpX0taseumQpWzJjDjQAILMWBUBtTQ";

export default function FlashPlayerPage() {
  const { href } = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("กำลังเตรียมการถอดรหัส Flash...");

  useEffect(() => {
    // 1. โหลด Ruffle Script จาก CDN
    let player: RufflePlayerInstance | null = null;
    const script = document.createElement("script");
    script.src = RUFFLE_SRC;
    script.integrity = RUFFLE_SRI;
    script.crossOrigin = "anonymous";
    script.async = true;
    script.onerror = () => {
      setStatus("ไม่สามารถโหลดตัวเล่นสื่อการสอนได้ กรุณารีเฟรชหน้าจออีกครั้ง");
    };
    document.body.appendChild(script);

    script.onload = () => {
      try {
        const ruffle = window.RufflePlayer.newest();
        player = ruffle.createPlayer();
        
        if (containerRef.current) {
          containerRef.current.innerHTML = ""; // ล้างข้อมูลเก่า
          containerRef.current.appendChild(player);
          
          // 2. โหลดไฟล์จากโฟลเดอร์ public
          player.load("/flash-player/ตัวเปิด.swf").then(() => {
            setStatus("โหลดสื่อการสอนสำเร็จ");
          }).catch((err: unknown) => {
            setStatus("เกิดข้อผิดพลาดในการโหลดไฟล์ .swf");
            console.error(err);
          });

          // ปรับแต่งขนาด Player
          player.style.width = "100%";
          player.style.height = "100%";
          player.style.aspectRatio = "4/3"; // สัดส่วนปกติของไฟล์ Flash เก่า
        }
      } catch {
        setStatus("Browser ของคุณไม่รองรับการจำลอง Flash");
      }
    };

    return () => {
      if (player) {
        // พยายามหยุดเสียงภายใน player ก่อนลบ
        try { player.pause?.(); } catch { /* player may already be torn down */ }
        player.remove();
      }
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-[80vh] bg-surface-sunken pb-12">
      {/* ส่วนหัว */}
      <div className="bg-surface-raised border-b border-border py-8 shadow-sm">
        <div className="max-w-5xl mx-auto px-6">
          <Link href={href('/')} className="inline-flex items-center gap-2 text-brand font-bold text-sm mb-4">
            <ArrowLeft size={16} /> กลับหน้าหลัก
          </Link>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-brand-soft text-brand rounded-2xl">
              <Monitor size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-fg">นวัตกรรมเรื่อง FlowChart</h1>
              <p className="text-fg-muted text-sm">{status}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 mt-10">
        {/* กรอบรันไฟล์ Flash */}
        <div className="bg-surface-raised p-2 rounded-2xl shadow-2xl border border-border overflow-hidden aspect-[4/3] flex items-center justify-center relative">
          <div ref={containerRef} className="w-full h-full rounded-2xl overflow-hidden bg-surface-inverse">
             {/* Ruffle Player จะถูกแทรกที่นี่ */}
          </div>
        </div>

        <div className="mt-8 bg-brand-soft border border-border p-6 rounded-2xl">
          <h3 className="font-bold text-brand mb-2 flex items-center gap-2">
            💡 คำแนะนำการใช้งาน
          </h3>
          <ul className="text-sm text-brand space-y-2 list-disc list-inside font-light">
            <li>สื่อการสอนนี้ใช้เทคโนโลยี Ruffle เพื่อจำลองการทำงานของ Flash</li>
            <li>หากภาพไม่แสดงผล ให้ลองรีเฟรชหน้าจออีกครั้ง</li>
            <li>รองรับการใช้งานบนคอมพิวเตอร์และแท็บเล็ตได้ดีที่สุด</li>
          </ul>
        </div>
      </div>
    </div>
  );
}