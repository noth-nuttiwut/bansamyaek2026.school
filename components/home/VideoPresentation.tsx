"use client";

import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

/** School introduction video; the YouTube player loads only when the visitor presses play. */
export default function VideoPresentation({ title }: { title: string }) {
  return (
    <div className="aspect-video overflow-hidden rounded-2xl border border-border shadow-card">
      <LiteYouTubeEmbed id="c7u-j6fPDws" title={title} params="autoplay=0&mute=0" iframeClass="h-full w-full" />
    </div>
  );
}
