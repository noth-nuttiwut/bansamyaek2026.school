import Director from '@/components/home/Director';
import Departments from '@/components/home/Departments';
import Awards from '@/components/home/Awards';
import VideoAndLocation from '@/components/home/VideoAndLocation';
import OnlineServices from '@/components/home/OnlineServices';
import Hero from '@/components/home/Hero';
import ActivityCarousel from '@/components/home/ActivityCarousel';
import ProcurementAnnouncement from '@/components/home/ProcurementAnnouncement';
import type { Metadata } from 'next';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <div className="min-h-screen bg-surface">
      <ActivityCarousel />
      <Hero />
      <Director />
      <Awards />
      <Departments />
      <VideoAndLocation />
      <ProcurementAnnouncement />
      <OnlineServices />
    </div>
  );
}