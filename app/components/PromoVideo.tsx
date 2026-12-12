"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./PromoVideo.module.css";
import { useLanguage } from "../context/LanguageContext";

const PromoVideo: React.FC = () => {
  const { language } = useLanguage();
  const fgRef = useRef<HTMLVideoElement>(null);
  const bgRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const copy = {
    en: {
      label: "Watch Us",
      subtitle: "A taste of Το Διαμάντι — straight from the grill.",
      sound: "Sound",
      soundOn: "Sound on",
    },
    gr: {
      label: "Δείτε μας",
      subtitle: "Μια γεύση από Το Διαμάντι — κατευθείαν από τη σχάρα.",
      sound: "Ήχος",
      soundOn: "Ήχος ανοιχτός",
    },
  };

  // Autoplay muted (social-reel style), but respect reduced-motion.
  useEffect(() => {
    const fg = fgRef.current;
    const bg = bgRef.current;
    if (fg) fg.muted = true;
    if (bg) bg.muted = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      bg?.play().catch(() => {});
      fg?.play().catch(() => {});
    }
  }, []);

  const toggleSound = () => {
    const v = fgRef.current;
    if (!v) return;
    const next = !muted;
    setMuted(next);
    v.muted = next;
    if (!next) v.play().catch(() => {});
  };

  return (
    <section className={styles.promoSection} aria-label={copy[language].label}>
      <video
        ref={bgRef}
        className={styles.backdrop}
        src="/promo.mp4"
        muted
        loop
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        preload="auto"
      />
      <div className={styles.backdropOverlay} aria-hidden="true" />

      <div className={styles.inner}>
        <p className={styles.subtitle}>{copy[language].subtitle}</p>
        <div className={styles.videoWrap}>
          <video
            ref={fgRef}
            className={styles.video}
            src="/promo.mp4"
            muted
            loop
            playsInline
            controls
            preload="auto"
            aria-label={copy[language].label}
          />
          <button
            type="button"
            className={styles.soundBtn}
            onClick={toggleSound}
            aria-pressed={!muted}
          >
            {muted ? `🔇 ${copy[language].sound}` : `🔊 ${copy[language].soundOn}`}
          </button>
        </div>
      </div>
    </section>
  );
};

export default PromoVideo;
