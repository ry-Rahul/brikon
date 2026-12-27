"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cldVideo } from "@/lib/cloudinary";
import fallback from "@/public/hero/hero-video-fallback.jpg";

const VIDEO_ID = "Brikon_expert_painting_20_percent_money_back.mp4"; // Cloudinary: home page hero video

/**
 * Home page hero background: a muted video that loops forever, over a still image of the same scene.
 * The image (served from this site, not Cloudinary) shows while the video loads, and stays if the
 * video fails to load or play for any reason, or if the visitor prefers reduced motion.
 * Anchored to the top so the logo and headline are never cropped (the hero box is wider than 16:9).
 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFailed(true); // show the still image only
      return;
    }
    // Autoplay can be blocked (e.g. data saver / low-power mode): fall back to the image then too.
    v.play().catch(() => setFailed(true));
  }, []);

  return (
    <>
      <Image src={fallback} alt="Living room with floral wallpaper and a pink tufted sofa" aria-hidden priority placeholder="blur" sizes="100vw" className="absolute inset-0 size-full object-cover object-top" />
      {!failed && (
        <video
          ref={ref}
          className="absolute inset-0 size-full object-cover object-top"
          src={cldVideo(VIDEO_ID, 1920)}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          onError={() => setFailed(true)}
        />
      )}
    </>
  );
}
