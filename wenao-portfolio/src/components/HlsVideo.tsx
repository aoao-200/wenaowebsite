import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    Hls: any;
  }
}

interface HlsVideoProps {
  url: string;
  className?: string;
}

const HlsVideo: React.FC<HlsVideoProps> = ({ url, className }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: any;

    const initPlayer = () => {
      if (window.Hls && window.Hls.isSupported()) {
        hls = new window.Hls();
        hls.loadSource(url);
        hls.attachMedia(video);
        hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch(console.error);
        });
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = url;
        video.addEventListener('loadedmetadata', () => {
          video.play().catch(console.error);
        });
      }
    };

    if (window.Hls) {
      initPlayer();
    } else {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/hls.js@latest';
      script.onload = initPlayer;
      document.body.appendChild(script);
    }

    return () => {
      if (hls) hls.destroy();
    };
  }, [url]);

  return <video ref={videoRef} className={className} autoPlay loop muted playsInline />;
};

export default HlsVideo;
