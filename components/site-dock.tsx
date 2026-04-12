"use client";

import * as React from "react";
import { motion } from "framer-motion";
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
  type LucideIcon,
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

const ICONS: Record<TimelineIconKey, LucideIcon> = {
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

interface DockProps {
  items: TimelineItem[];
  selectedHref?: string;
  className?: string;
}

interface DockIconButtonProps {
  Icon: LucideIcon;
  label: string;
  onClick?: () => void;
  isSelected?: boolean;
}

const floatingAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-2, 2, -2],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

function DockIconButton({ Icon, label, onClick, isSelected }: DockIconButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      type="button"
      className={`flex min-h-[90px] w-full min-w-0 flex-col items-center justify-start gap-2 rounded-xl px-2 py-3 text-center transition-colors ${
        isSelected
          ? "bg-[var(--brand-600)] text-white"
          : "text-[var(--brand-900)] hover:bg-slate-100/80"
      }`}
      aria-label={label}
    >
      <Icon className="h-5 w-5" />
      <span className="line-clamp-2 text-[11px] font-medium leading-4 sm:text-xs">
        {label}
      </span>
    </motion.button>
  );
}

export default function SiteDock({ items, selectedHref, className }: DockProps) {
  const router = useRouter();

  return (
    <div className={`w-full ${className ?? ""}`}>
      <div className="mx-auto w-full max-w-4xl">
        <motion.div
          initial="initial"
          animate="animate"
          variants={floatingAnimation}
          className="mx-auto grid w-full grid-cols-2 gap-2 rounded-2xl border border-border bg-background/90 p-2 shadow-lg backdrop-blur-lg transition-shadow duration-300 hover:shadow-xl sm:grid-cols-3 lg:grid-cols-6"
        >
          {items.map((item) => (
            <DockIconButton
              key={item.id}
              Icon={ICONS[item.icon]}
              label={item.title}
              isSelected={item.href === selectedHref}
              onClick={() => {
                startRouteTransition();
                router.push(item.href);
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
