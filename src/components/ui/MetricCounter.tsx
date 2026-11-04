"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
export function MetricCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 2000,
  delay = 0,
  decimals = 0,
  className,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  delay?: number;
  decimals?: number;
  className?: string;
}) {
  const [displayValue, setDisplayValue] = React.useState(0);
  const element = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    let frame = 0;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDisplayValue(value); return; }
      timer = setTimeout(() => {
      let startTime: number;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / Math.max(duration, 1), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(value * eased);
        if (progress < 1) (frame = requestAnimationFrame(animate));
        else setDisplayValue(value);
      };
      (frame = requestAnimationFrame(animate));
      }, delay);
    });
    if (element.current) observer.observe(element.current);
    return () => { observer.disconnect(); clearTimeout(timer); cancelAnimationFrame(frame); };
  }, [value, duration, delay]);

  return (
    <span ref={element} className={cn("font-mono tabular-nums", className)}>
      {prefix}
      {displayValue.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}
