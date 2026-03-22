"use client";

import { useRouter } from "next/navigation";
import { startRouteTransition } from "@/components/route-transition-overlay";

interface LoadingLinkProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export default function LoadingLink({
  href,
  className,
  children,
}: LoadingLinkProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        startRouteTransition();
        router.push(href);
      }}
    >
      {children}
    </button>
  );
}
