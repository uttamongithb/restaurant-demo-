import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Preloader({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const [visible, setVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        document.body.style.overflow = "";
        window.dispatchEvent(new Event("resize"));
        onComplete?.();
      },
    });

    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.5, ease: "power2.inOut" }
    )
      .to(lineRef.current, {
        scaleX: 0,
        transformOrigin: "right center",
        duration: 0.6,
        ease: "power2.inOut",
      })
      .to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 1,
          ease: "power3.inOut",
        },
        "-=0.35"
      );

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream"
    >
      <h1 className="font-display text-4xl font-light tracking-[0.2em] text-ink md:text-5xl">
        AURUM
      </h1>
      <div className="mt-8 h-px w-40 overflow-hidden bg-ink/10">
        <div
          ref={lineRef}
          className="h-full w-full origin-left bg-gold"
        />
      </div>
    </div>
  );
}
