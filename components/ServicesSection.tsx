"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const SERVICES = [
  {
    id: "design",
    title: "Design",
    italic: false,
    label: "Interfaces that feel like futures. Not templates.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "develop",
    title: "Develop",
    italic: true,
    label: "Code that performs like a machine and feels like art.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "consult",
    title: "Consult",
    italic: false,
    label: "Strategy before a single line is written.",
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1200&q=80",
  }
];

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobileSize, setIsMobileSize] = useState(false);

  useEffect(() => {
    const checkSize = () => {
      setIsMobileSize(window.innerWidth < 768);
    };
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  return (
    <section
      className="w-full flex overflow-hidden"
      style={{
        height: "100vh",
        flexDirection: isMobileSize ? "column" : "row",
        backgroundColor: "var(--background)",
        borderTop: "1px solid rgba(var(--stone-rgb, 180,170,155), 0.2)",
        borderBottom: "1px solid rgba(var(--stone-rgb, 180,170,155), 0.2)",
      }}
    >
      {SERVICES.map((service, index) => {
        const isHovered = hoveredIndex === index;
        const isOthersHovered = hoveredIndex !== null && hoveredIndex !== index;

        return (
          <div
            key={service.id}
            className="relative cursor-pointer overflow-hidden group"
            style={{
              flex: isHovered ? "2.5 1 0%" : isOthersHovered ? "0.5 1 0%" : "1 1 0%",
              transition: "flex 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
              borderRight: !isMobileSize && index < 2 ? "1px solid rgba(180,170,155,0.2)" : "none",
              borderBottom: isMobileSize && index < 2 ? "1px solid rgba(180,170,155,0.2)" : "none",
              height: isMobileSize ? "33.33%" : "100%",
              width: isMobileSize ? "100%" : "33.33%",
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Background Image Reveal */}
            <div
              className="absolute inset-0 z-0"
              style={{
                transform: isHovered ? "scale(1)" : "scale(1.1)",
                transition: "transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                quality={60}
                sizes="50vw"
                style={{
                  objectFit: "cover",
                  opacity: isHovered ? 1 : 0,
                  transition: "opacity 0.8s ease",
                }}
              />
              {/* Dark overlay */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundColor: "rgba(0,0,0,0.4)",
                  opacity: isHovered ? 1 : 0,
                  transition: "opacity 0.8s ease",
                }}
              />
            </div>

            {/* Content Container */}
            <div
              className="relative z-10 w-full h-full flex flex-col justify-center items-center"
              style={{ padding: isMobileSize ? "1rem" : "2rem" }}
            >
              {/* Massive Typography */}
              <h2
                className={cn(
                  service.italic ? "font-editorial italic" : "font-display font-extrabold uppercase"
                )}
                style={{
                  fontSize: isHovered
                    ? (isMobileSize ? "clamp(3rem, 10vw, 4.5rem)" : "clamp(6rem, 12vw, 15rem)")
                    : isOthersHovered
                      ? (isMobileSize ? "clamp(1.2rem, 4vw, 1.8rem)" : "clamp(2rem, 4vw, 5rem)")
                      : (isMobileSize ? "clamp(2rem, 7vw, 3rem)" : "clamp(4rem, 8vw, 10rem)"),
                  color: isHovered
                    ? "var(--cloud)"
                    : isOthersHovered
                      ? "var(--stone)"
                      : "var(--ink)",
                  letterSpacing: service.italic ? "normal" : "-0.04em",
                  lineHeight: 0.8,
                  whiteSpace: "nowrap",
                  transform: isHovered ? (isMobileSize ? "translateY(-1.2rem)" : "translateY(-3rem)") : "translateY(0)",
                  transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                {service.title}
              </h2>

              {/* Revealed Text on hover */}
              <div
                className="absolute flex flex-col items-center text-center"
                style={{
                  bottom: isMobileSize ? "1.5rem" : "4rem",
                  left: isMobileSize ? "1rem" : "2rem",
                  right: isMobileSize ? "1rem" : "2rem",
                  opacity: isHovered ? 1 : 0,
                  transform: isHovered ? "translateY(0)" : "translateY(2.5rem)",
                  transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                  transitionDelay: isHovered ? "0.1s" : "0s",
                  pointerEvents: isHovered ? "auto" : "none",
                }}
              >
                <div className="flex items-center gap-4" style={{ marginBottom: isMobileSize ? "0.5rem" : "1rem" }}>
                  <div style={{ width: "2rem", height: "1px", backgroundColor: "var(--electric)" }} />
                  <span className="font-display" style={{ fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--electric)" }}>
                    Explore
                  </span>
                  <div style={{ width: "2rem", height: "1px", backgroundColor: "var(--electric)" }} />
                </div>
                <p className="font-editorial" style={{ fontSize: isMobileSize ? "clamp(1.1rem, 2.5vw, 1.4rem)" : "clamp(1.5rem, 2.5vw, 1.875rem)", color: "rgba(255,255,255,0.9)", maxWidth: "24rem" }}>
                  {service.label}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
