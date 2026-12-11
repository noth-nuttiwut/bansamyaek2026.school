
import { getELearningData } from "@/lib/googleDrive";
import MultiVideoPlayer from "@/components/e-learning/VideoPlayerCard";
import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/i18n';

export async function metadata(lang: Locale, params: Promise<{ subject: string }>): Promise<Metadata> {
  const { subject } = await params;
  const subjectName = decodeURIComponent(subject);

  return pageMetadata(lang, {
    title: `บทเรียนออนไลน์วิชา ${subjectName}`,
    description: `คลังสื่อการสอนและบทเรียนออนไลน์วิชา ${subjectName} สำหรับนักเรียนโรงเรียนบ้านสามแยก เรียนรู้ได้ทุกที่ทุกเวลา`,
    path: `/e-learning/${encodeURIComponent(subjectName)}`,
  });
}

export async function staticParams() {
  const data = await getELearningData();
  return data.map((item) => ({
    subject : item.subject,
  }));
}

export default async function ELearningRoom({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;

    // กรองข้อมูลวิชาที่เลือก
  const decodedSubject = decodeURIComponent(subject);
  const data = await getELearningData();
  
  if (!data) {
    return <div>ไม่พบข้อมูล</div>;
  }
  
  const subjectData = data.find(s => s.subject === decodedSubject);
  
  return (
    <>
        {subjectData ? (
          <MultiVideoPlayer subjectData={subjectData} />
        ) : (
          <div className="p-20 text-center">
            <h2 className="text-xl font-bold">ไม่พบวิชาที่ต้องการ</h2>
            <p className="text-fg-muted">กรุณากลับไปเลือกวิชาใหม่อีกครั้ง</p>
          </div>
        )}
      </>
  );
  
}