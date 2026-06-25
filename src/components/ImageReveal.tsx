import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ImageReveal({
  src,
  alt,
  className = "",
  parallax = false,
  scale = 1.15,
}: {
  src: string;
  alt: string;
  className?: string;
  parallax?: boolean;
  scale?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return;

    const ctx = gsap.context(() => {
      gsap.set(container, { clipPath: "inset(0 100% 0 0)" });
      gsap.set(image, { scale });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      tl.to(container, {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.2,
        ease: "power3.inOut",
      }).to(
        image,
        {
          scale: 1,
          duration: 1.6,
          ease: "power2.out",
        },
        0
      );

      if (parallax) {
        gsap.to(image, {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, container);

    return () => ctx.revert();
  }, [scale, parallax]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="h-full w-full object-cover will-change-transform"
        loading="lazy"
      />
    </div>
  );
}
