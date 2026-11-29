'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A muted looping clip that only downloads and plays while it is on screen.
 * A plain `autoPlay` video would start fetching the whole file on page load.
 * Visitors who prefer reduced motion get a paused video with controls instead.
 */
export default function AutoplayVideo({ src, poster, width, height, label, className }) {
  const ref = useRef(null);
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShowControls(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // play() rejects if the browser blocks autoplay; the poster stays up in that case.
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
      controls={showControls}
      preload="none"
      muted
      loop
      playsInline
      className={className}
    />
  );
}
