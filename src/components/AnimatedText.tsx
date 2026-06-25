import { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span";

interface AnimatedTextProps {
  children: string;
  as?: Tag;
  className?: string;
  splitBy?: "words" | "lines" | "chars";
  delay?: number;
  trigger?: boolean;
  stagger?: number;
  duration?: number;
}

export default function AnimatedText({
  children,
  as: Tag = "span",
  className = "",
  splitBy = "words",
  delay = 0,
  trigger = true,
  stagger = 0.04,
  duration = 1,
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const types =
      splitBy === "lines" ? "lines" : splitBy === "chars" ? "chars" : "words";

    const split = new SplitType(el, { types });
    const targets =
      splitBy === "lines"
        ? split.lines
        : splitBy === "chars"
          ? split.chars
          : split.words;

    if (!targets) return;

    gsap.set(targets, { yPercent: 110, opacity: 0 });

    const tween = gsap.to(targets, {
      yPercent: 0,
      opacity: 1,
      duration,
      ease: "power3.out",
      stagger,
      delay,
      scrollTrigger: trigger
        ? {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          }
        : undefined,
    });

    return () => {
      tween.kill();
      split.revert();
    };
  }, [children, splitBy, delay, trigger, stagger, duration]);

  return (
    <div className="overflow-hidden">
      <Tag ref={ref as any} className={className}>
        {children}
      </Tag>
    </div>
  );
}
