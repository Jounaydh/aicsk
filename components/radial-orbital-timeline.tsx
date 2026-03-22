"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { startRouteTransition } from "@/components/route-transition-overlay";
import {
  BookOpen,
  Dumbbell,
  FlaskConical,
  GraduationCap,
  MapPinned,
  MessageCircle,
  Music,
  School,
  Trophy,
} from "lucide-react";

export type TimelineIconKey =
  | "graduation-cap"
  | "book-open"
  | "flask"
  | "trophy"
  | "music"
  | "contact"
  | "facilities"
  | "branches"
  | "about-schools";

const ICONS: Record<TimelineIconKey, React.ElementType> = {
  "graduation-cap": GraduationCap,
  "book-open": BookOpen,
  flask: FlaskConical,
  trophy: Trophy,
  music: Music,
  contact: MessageCircle,
  facilities: Dumbbell,
  branches: MapPinned,
  "about-schools": School,
};

export interface TimelineItem {
  id: number;
  title: string;
  icon: TimelineIconKey;
  href: string;
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
  selectedHref?: string;
}

export default function RadialOrbitalTimeline({
  timelineData,
  selectedHref,
}: RadialOrbitalTimelineProps) {
  const router = useRouter();
  const [rotationAngle, setRotationAngle] = useState(0);
  const [radius, setRadius] = useState(280);

  useEffect(() => {
    const setOrbitRadius = () => {
      const width = window.innerWidth;
      if (width < 450) {
        setRadius(150);
        return;
      }
      if (width < 640) {
        setRadius(185);
        return;
      }
      if (width < 1024) {
        setRadius(230);
        return;
      }
      setRadius(280);
    };

    setOrbitRadius();
    window.addEventListener("resize", setOrbitRadius);
    return () => window.removeEventListener("resize", setOrbitRadius);
  }, []);

  useEffect(() => {
    const rotationTimer = setInterval(() => {
      setRotationAngle((prev) => Number(((prev + 0.25) % 360).toFixed(3)));
    }, 50);

    return () => clearInterval(rotationTimer);
  }, []);

  const selectedOffsetAngle = useMemo(() => {
    if (!selectedHref) return 0;
    const nodeIndex = timelineData.findIndex((item) => item.href === selectedHref);
    if (nodeIndex < 0) return 0;
    const totalNodes = timelineData.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;
    return 270 - targetAngle;
  }, [selectedHref, timelineData]);

  const displayRotationAngle = rotationAngle + selectedOffsetAngle;

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + displayRotationAngle) % 360;
    const radian = (angle * Math.PI) / 180;

    const x = radius * Math.cos(radian);
    const y = radius * Math.sin(radian);
    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(
      0.82,
      Math.min(1, 0.82 + 0.18 * ((1 + Math.sin(radian)) / 2))
    );

    return { x, y, zIndex, opacity };
  };

  return (
    <div className="relative flex h-[700px] w-full max-w-6xl items-center justify-center sm:h-[820px]">
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ perspective: "1000px" }}
      >
        <div
          className="absolute rounded-full border-2 border-[#c9a227]/85"
          style={{
            width: radius * 2 + 180,
            height: radius * 2 + 180,
            background:
              "radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.96) 50%, rgba(255,255,255,0.9) 64%, rgba(255,255,255,0.76) 76%, rgba(255,255,255,0.54) 87%, rgba(255,255,255,0.24) 95%, rgba(255,255,255,0) 100%)",
          }}
        />
        <div className="absolute z-10 h-36 w-36 sm:h-44 sm:w-44">
          <Image
            src="/middle.png"
            alt="School center"
            fill
            className="object-contain"
            sizes="(min-width: 640px) 176px, 144px"
            priority
          />
        </div>
        <div
          className="absolute rounded-full border-[3px] border-[var(--brand-500)]/75 shadow-[0_0_22px_rgba(34,197,198,0.22)]"
          style={{ width: radius * 2, height: radius * 2 }}
        />

        {timelineData.map((item, index) => {
          const pos = calculateNodePosition(index, timelineData.length);
          const Icon = ICONS[item.icon];
          const isSelected = item.href === selectedHref;
          const isDimmed = Boolean(selectedHref) && !isSelected;

          return (
            <button
              key={item.id}
              type="button"
              className="absolute cursor-pointer"
              style={{
                transform: `translate(${pos.x}px, ${pos.y}px)`,
                zIndex: pos.zIndex,
                opacity: isDimmed ? 0.78 : pos.opacity,
                willChange: "transform",
              }}
              onClick={() => {
                startRouteTransition();
                router.push(item.href);
              }}
            >
              <div
                className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 sm:h-11 sm:w-11 ${
                  isSelected
                    ? "border-[var(--brand-800)] bg-[var(--brand-600)] text-white"
                    : "border-[var(--brand-800)] bg-white text-[var(--brand-900)] hover:scale-110 hover:border-[var(--brand-600)] hover:text-[var(--brand-700)]"
                }`}
              >
                <Icon size={16} />
              </div>

              <div
                className={`absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold tracking-wide transition-colors sm:text-xs ${
                  isSelected
                    ? "text-[var(--brand-700)]"
                    : "text-[var(--brand-900)] hover:text-[var(--brand-700)]"
                }`}
                style={{ textShadow: "0 1px 3px rgba(255,255,255,0.9)" }}
              >
                {item.title}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
