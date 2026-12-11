"use client";

import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';
import { PlayCircle } from 'lucide-react';


export default function VideoPresentation() {
  return (
    <div className="space-y-6 text-center lg:text-left">
      <h2 className="text-2xl font-bold text-heading flex items-center justify-center lg:justify-start gap-3">
        <span className="w-10 h-10 bg-brand-soft text-brand rounded-full flex items-center justify-center">
          <PlayCircle className="h-5 w-5" aria-hidden="true" />
        </span>
        วิดีโอแนะนำโรงเรียน
      </h2>
      <div className="aspect-video rounded-2xl overflow-hidden shadow-card border border-border">
        <LiteYouTubeEmbed 
          id="c7u-j6fPDws" // ใส่ Video ID
          title="แนะนำโรงเรียน"
          params="autoplay=0&mute=0"
          iframeClass='"w-full h-full'
          
        />
        {/*<iframe
          name='Bansamyaek introduce video'
          className="w-full h-full"
          src="https://www.youtube.com/embed/c7u-j6fPDws"
          frameBorder="0"
          allowFullScreen={false}
        ></iframe>*/}
      </div>
    </div>
  );
}
