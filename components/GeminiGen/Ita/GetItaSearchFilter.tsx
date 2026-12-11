"use client";
import { useState, useMemo } from 'react';
import ItaCard from '@/components/GeminiGen/Ita/ItaCard';
import { ITA_SECTIONS, sectionItems, getItaTitle } from '@/libs/constants';
import type { ITAGroup } from '@/types/ita';

export default function ItaSearchFilter({ data }: { data: ITAGroup[] }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const title = getItaTitle(item.folder_name);
      return item.folder_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
             title.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [searchTerm, data]);

  const groupedData = useMemo(() => {
    const groups: Record<string, ITAGroup[]> = {};
    Object.keys(sectionItems).forEach(key => {
      const codes = sectionItems[key].map(s => s.code);
      const matches = filteredData.filter(d => codes.includes(d.folder_name));
      if (matches.length > 0) groups[key] = matches;
    });
    return groups;
  }, [filteredData]);

  return (
    <div className="space-y-24">
      {/* Search Bar - ดีไซน์ Minimal */}
      <div className="max-w-xl mx-auto mb-20">
        <div className="relative group">
          <label htmlFor="ita-search" className="sr-only">ค้นหาหัวข้อ ITA ด้วยรหัส O หรือชื่อหัวข้อ</label>
          <input 
            id="ita-search"
            type="search"
            placeholder="ค้นหารหัส O หรือ ชื่อหัวข้อ..."
            className="w-full min-h-12 px-6 py-3 rounded-xl bg-surface-raised text-fg placeholder:text-fg-muted border border-border-strong shadow-card focus:border-brand transition-colors font-medium"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {Object.entries(groupedData).map(([sectionKey, items], index) => (
        <section key={sectionKey+"==="+index} className="relative">
          {/* 🛠 เส้นแบ่ง Section (จะแสดงตั้งแต่ Section ที่ 2 เป็นต้นไป) */}
          {index !== 0 && (
            <div className="absolute -top-12 left-0 w-full flex items-center gap-4 opacity-50">
              <div className="h-px flex-grow bg-gradient-to-r from-transparent via-border-strong to-transparent"></div>
              <div className="w-2 h-2 rounded-full bg-pink-500"></div>
              <div className="h-px flex-grow bg-gradient-to-r from-transparent via-border-strong to-transparent"></div>
            </div>
          )}

          {/* Section Header ตามแบบที่คุณต้องการ */}
          <div className="flex items-center gap-6 mb-12">
            <div className="w-14 h-14 shrink-0 bg-primary rounded-2xl flex items-center justify-center">
                <svg aria-hidden="true" className="w-7 h-7 text-primary-fg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-heading leading-tight">
                {index + 1}. {ITA_SECTIONS[sectionKey]?.title}
              </h2>
              <p className="text-accent-text mt-2 font-heading font-semibold tracking-wide flex items-center gap-2">
                <span aria-hidden="true" className="w-8 h-0.5 bg-pink-300"></span>
                {ITA_SECTIONS[sectionKey]?.range}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {items.map((item) => (
              <ItaCard 
                key={item.folder_name}
                item={{
                  id: item.folder_name,
                  title: getItaTitle(item.folder_name),
                  detail: `เอกสารรวม ${item.files.length} ไฟล์`
                }}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
