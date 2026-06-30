"use client";

import { useEffect, useRef, ReactNode } from "react";

type AnimationType =
  | "fade-in"
  | "fade-in-up"
  | "fade-in-down"
  | "fade-in-left"
  | "fade-in-right"
  | "scale-in";

interface FadeInProps {
  children: ReactNode;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

export default function FadeIn({
  children,
  animation = "fade-in-up",
  delay = 0,
  duration = 600,
  className = "",
  once = true,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.animationName = animation;
          el.style.animationDuration = `${duration}ms`;
          el.style.animationDelay = `${delay}ms`;
          el.style.animationFillMode = "both";
          el.style.animationTimingFunction = "ease-out";
          if (once) observer.unobserve(el);
        } else if (!once) {
          el.style.animationName = "none";
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [animation, delay, duration, once]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ opacity: 0 }}
    >
      {children}
    </div>
  );
}
