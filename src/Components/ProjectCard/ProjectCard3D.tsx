import { useRef, useState, useEffect, type ReactNode, type PointerEvent } from "react";

interface ProjectCard3DProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function ProjectCard3D({
  children,
  className = "",
  onClick,
}: ProjectCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glareStyle, setGlareStyle] = useState({ opacity: 0, x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    // Only apply 3D tilt on fine pointer devices (desktop mouse)
    if (e.pointerType === "touch") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -((y - centerY) / centerY) * 6; // max 6 deg
    const rotateY = ((x - centerX) / centerX) * 6;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(
        2
      )}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`;
      setGlareStyle({ opacity: 1, x: glareX, y: glareY });
    });
  };

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    const card = cardRef.current;
    if (!card) return;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    card.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    setGlareStyle((prev) => ({ ...prev, opacity: 0 }));

    setTimeout(() => {
      if (card) {
        card.style.transition = "";
      }
    }, 500);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      className={`relative will-change-transform ${className}`}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {children}

      {/* Dynamic Lighting / Glare Gradient Effect */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 rounded-[22px] transition-opacity duration-300"
        style={{
          opacity: glareStyle.opacity ? (isHovered ? 0.16 : 0) : 0,
          background: `radial-gradient(circle 350px at ${glareStyle.x}% ${glareStyle.y}%, rgba(255, 255, 255, 0.8), transparent 70%)`,
        }}
      />
    </div>
  );
}
