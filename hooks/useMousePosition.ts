"use client";

import { useEffect, useRef } from "react";

type MouseData = {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
  velocityX: number;
  velocityY: number;
};

export function useMousePosition() {
  const mouse = useRef<MouseData>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
    velocityX: 0,
    velocityY: 0,
  });

  const last = useRef({ x: 0, y: 0, time: 0 });
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const update = (e: MouseEvent) => {
      if (frame.current) return;

      frame.current = requestAnimationFrame(() => {
        const now = performance.now();
        const dt = now - last.current.time || 16;

        const dx = e.clientX - last.current.x;
        const dy = e.clientY - last.current.y;

        const velocityX = dx / dt;
        const velocityY = dy / dt;

        const { innerWidth, innerHeight } = window;

        mouse.current = {
          x: e.clientX,
          y: e.clientY,
          normalizedX: (e.clientX / innerWidth) * 2 - 1,
          normalizedY: (e.clientY / innerHeight) * 2 - 1,
          velocityX,
          velocityY,
        };

        last.current = {
          x: e.clientX,
          y: e.clientY,
          time: now,
        };

        frame.current = null;
      });
    };

    window.addEventListener("mousemove", update);

    return () => {
      window.removeEventListener("mousemove", update);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  return mouse;
}