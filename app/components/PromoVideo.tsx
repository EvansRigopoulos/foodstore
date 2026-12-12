"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./PromoVideo.module.css";
import { useLanguage } from "../context/LanguageContext";

const PromoVideo: React.FC = () => {
  const { language } = useLanguage();
  const fgRef = useRef<HTMLVideoElement>(null);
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
  // Then turn the sound on at the visitor's first interaction with the page —
  // browsers block autoplay-with-sound until a user gesture, so this is as
  // close to "sound on load" as the web allows.
  useEffect(() => {
    const fg = fgRef.current;
    if (fg) fg.muted = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    fg?.play().catch(() => {});

    const events = ["pointerdown", "touchstart", "keydown"];
    let used = false;
    const enableSound = () => {
      if (used) return;
      used = true;
      const v = fgRef.current;
      if (v) {
        v.muted = false;
        setMuted(false);
        v.play().catch(() => {});
      }
      events.forEach((e) => window.removeEventListener(e, enableSound));
    };
    events.forEach((e) =>
      window.addEventListener(e, enableSound, { passive: true })
    );
    return () =>
      events.forEach((e) => window.removeEventListener(e, enableSound));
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
      <p className={styles.subtitle}>{copy[language].subtitle}</p>
      <div className={styles.videoWrap}>
        <video
          ref={fgRef}
          className={styles.video}
          src="/promo.mp4"
          muted
          playsInline
          controls
          preload="auto"
          aria-label={copy[language].label}
        />
        <div className={styles.overlay} aria-hidden="true" />
        <button
          type="button"
          className={styles.soundBtn}
          onClick={toggleSound}
          aria-pressed={!muted}
        >
          {muted ? `🔇 ${copy[language].sound}` : `🔊 ${copy[language].soundOn}`}
        </button>
      </div>
    </section>
  );
};

export default PromoVideo;
