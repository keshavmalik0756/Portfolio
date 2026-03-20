"use client";

import { useEffect, useRef } from "react";

type ScrollData = {
  progress: number;
  scrollY: number;
  direction: "up" | "down";
  velocity: number;
};

export function useScrollProgress() {
  const scroll = useRef<ScrollData>({
    progress: 0,
    scrollY: 0,
    direction: "down",
    velocity: 0,
  });

  const last = useRef({ scrollY: 0, time: 0 });
  const ticking = useRef(false);

  useEffect(() => {
    const update = () => {
      const now = performance.now();
      const currentScrollY = window.scrollY;

      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollHeight > 0 ? (currentScrollY / scrollHeight) * 100 : 0;

      const dy = currentScrollY - last.current.scrollY;
      const dt = now - last.current.time || 16;

      const velocity = dy / dt;

      scroll.current = {
        progress,
        scrollY: currentScrollY,
        direction:
          currentScrollY > last.current.scrollY ? "down" : "up",
        velocity,
      };

      last.current = {
        scrollY: currentScrollY,
        time: now,
      };

      ticking.current = false;
    };

    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(update);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    // initial run
    update();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return scroll;
}