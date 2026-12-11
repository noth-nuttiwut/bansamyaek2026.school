import { User, ShieldCheck, Users } from 'lucide-react';
import { getAllStaffImages } from '@/lib/googleDrive';
import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/i18n';

export const metadata = (lang: Locale) => pageMetadata(lang, {
  title: { th: 'บุคลากรแยกตามกลุ่มงาน', en: 'Staff by department' },
  description: 'หัวหน้าและผู้ช่วยกลุ่มงานวิชาการ งบประมาณ บุคคล และบริหารทั่วไป โรงเรียนบ้านสามแยก',
  path: '/staff',
});
const deptsInfo = [
  { 
    name: "งานวิชาการ", 
    head: "สุพัตรา ลัมวุฒิ", 
    headImage: "/images/staffs/supatra-lamvutti.jpg",
    position: "ครู คศ.1",
    assistants: [
      {
        name: "อัยรินทร์ ธันยจิตรานนท์", 
        headImage: "/images/staffs/supatra-lamvutti.jpg",
        position: "ครู คศ.1",
        
      }
    ],
    color: "bg-primary", light: "bg-brand-soft text-brand"
  },
  { 
    name: "งานงบประมาณ", 
    head: "นันทกา สนิทใจรักษ์", 
    position: "ครู คศ.3",
    assistants: [
      {
        name: "อุไรวรรณ แพทย์มด", 
        headImage: "/images/staffs/supatra-lamvutti.jpg",
        position: "ครู คศ.1",
        
      }
    ],
    color: "bg-primary", light: "bg-brand-soft text-brand"
  },
  { 
    name: "งานบุคคล", 
    head: "ว่าที่ร้อยตรีหญิงอริศ รุ่งเอนก", 
    position: "ครู คศ.1",
    assistants: [
      {
        name: "นันทกา สนิทใจรักษ์", 
        headImage: "/images/staffs/supatra-lamvutti.jpg",
        position: "ครู คศ.3",
      }
    ],
    color: "bg-primary", light: "bg-brand-soft text-brand"
  },
  
  { 
    name: "งานบริหารทั่วไป", 
    head: "ปวิชญา ธิมะดี", 
    position: "พนักงานราชการ",
    assistants: [
      {
        name: "อรอนงค์ ศรีณรงค์", 
        headImage: "/images/staffs/supatra-lamvutti.jpg",
        position: "ครูผู้ช่วย",
      },
      {
        name: "สุพรรษา พุฒสูงเนิน", 
        headImage: "/images/staffs/supatra-lamvutti.jpg",
        position: "ครูอัตราจ้าง",
      },
      {
        name: "วิชัย โชคพิทักษ์สมบัติ", 
        headImage: "/images/staffs/supatra-lamvutti.jpg",
        position: "ลูกจ้างประจำ",
      } 
      
    ],
    color: "bg-primary", light: "bg-brand-soft text-brand"
  },
];

export default async function DepartmentStaff() {
  
  const staffs = await getAllStaffImages();
  
  if (!staffs) {
    return <div>Loading...</div>;
  }
  
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 space-y-20">
      <h1 className="sr-only">บุคลากรแยกตามกลุ่มงาน</h1>
      {deptsInfo.map((dept, idx) => (
        <div key={idx} className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          {/* Section Header */}
          <div className="flex items-center gap-5 border-b border-border pb-8">
            <div className={`w-14 h-14 ${dept.color} rounded-2xl flex items-center justify-center text-primary-fg`}>
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-heading">{dept.name}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 👑 หัวหน้างาน (โดดเด่นกว่า) */}
            <div className="md:col-span-1 bg-surface-raised p-10 rounded-2xl shadow-xl border-2 border-border relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4">
                <span className="bg-primary text-primary-fg text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">Head</span>
              </div>
              <div className="w-32 h-32 bg-surface-sunken rounded-3xl mx-auto mb-6 overflow-hidden ring-4 ring-brand-soft">
                {/* ใส่ Image จริงที่นี่ */}
                <div className="w-full h-full flex items-center justify-center text-border-strong"><User size={64} /></div>
              </div>
              <h3 className="text-xl font-bold text-center text-heading">{dept.head}</h3>
              <p className="text-center text-brand font-bold text-sm mt-2">ตำแหน่ง {dept.position}</p>
              <p className="text-center text-brand font-bold text-sm mt-2">หัวหน้า{dept.name}</p>
            </div>

            {/* 👥 ผู้ช่วยงาน (ขนาดเล็กลงมา) */}
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {dept.assistants.map((ast, aIdx) => (
                <div key={aIdx} className="bg-surface-sunken p-8 rounded-2xl border border-border flex items-center gap-6 hover:bg-surface-raised hover:shadow-lg transition-all">
                  <div className={`w-16 h-16 ${dept.light} rounded-2xl flex items-center justify-center shrink-0`}>
                    <Users className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-fg">{ast.name}</h4>
                    <p className="text-xs text-fg-muted font-bold uppercase tracking-wider mt-1">ตำแหน่ง {ast.position}</p>
                    <p className="text-xs text-fg-muted font-bold uppercase tracking-wider mt-1">ผู้ช่วยงาน{dept.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};