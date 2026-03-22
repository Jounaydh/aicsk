"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const NAV_START_EVENT = "app:navigation-start";
const MIN_VISIBLE_MS = 450;

export function startRouteTransition() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(NAV_START_EVENT));
  }
}

export default function RouteTransitionOverlay() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    const onStart = () => {
      startedAtRef.current = Date.now();
      setVisible(true);
    };

    window.addEventListener(NAV_START_EVENT, onStart);
    return () => window.removeEventListener(NAV_START_EVENT, onStart);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const elapsed = Date.now() - startedAtRef.current;
    const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);
    const timer = setTimeout(() => setVisible(false), remaining);
    return () => clearTimeout(timer);
  }, [pathname, visible]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="absolute inset-0 bg-white/55 backdrop-blur-[2px]" />
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div className="absolute h-20 w-20 animate-spin rounded-full border-4 border-[var(--brand-300)] border-t-[var(--brand-700)]" />
        <div className="h-5 w-5 rounded-full bg-[var(--brand-600)] shadow-[0_0_18px_rgba(47,154,170,0.45)]" />
      </div>
    </div>
  );
}
