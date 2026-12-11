import { MapPin } from 'lucide-react';
import { SITE_CONFIG } from '@/libs/siteConfig';

export default function Location() {
  return (
    <div className="space-y-6 text-center lg:text-left">
        <h2 className="text-2xl font-bold text-heading flex items-center justify-center lg:justify-start gap-3">
          <span className="w-10 h-10 bg-brand-soft text-brand rounded-full flex items-center justify-center"><MapPin className="h-5 w-5" aria-hidden="true" /></span>
            ที่ตั้งโรงเรียน
        </h2>
        <div className="aspect-video rounded-2xl overflow-hidden shadow-card border border-border">
        <iframe
          title="แผนที่ตั้งโรงเรียนบ้านสามแยก (Google Maps)"
          src={SITE_CONFIG.contact.mapUrl}
          width="600"
          height="450"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
          allowFullScreen={false}
          loading="lazy">
          </iframe>
        </div>
    </div>
  )
}