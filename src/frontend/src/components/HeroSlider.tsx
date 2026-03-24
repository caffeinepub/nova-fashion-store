import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

const slides = [
  {
    id: 0,
    headline: "MODERN\nMINIMALISM",
    subhead: "SPRING / SUMMER '26 COLLECTION",
    cta: "SHOP NEW ARRIVALS",
    ctaHref: "#new-in",
    bg: "linear-gradient(135deg, #2C2C34 0%, #1A1A22 60%, #0E0E14 100%)",
    accentColor: "#C8B8A8",
    textColor: "#F4F1EC",
    badge: "NEW SEASON",
  },
  {
    id: 1,
    headline: "NEW\nARRIVALS",
    subhead: "THE ESSENTIAL EDIT",
    cta: "DISCOVER NOW",
    ctaHref: "#accessories",
    bg: "linear-gradient(135deg, #C5A882 0%, #A88860 50%, #8A6840 100%)",
    accentColor: "#2C2C34",
    textColor: "#FFFFFF",
    badge: "JUST ARRIVED",
  },
  {
    id: 2,
    headline: "ACCESSORIES",
    subhead: "COMPLETE YOUR LOOK",
    cta: "SHOP ACCESSORIES",
    ctaHref: "#accessories",
    bg: "linear-gradient(135deg, #7A9A8A 0%, #5A7A6A 50%, #3A5A4A 100%)",
    accentColor: "#F4F1EC",
    textColor: "#FFFFFF",
    badge: "CURATED",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback((index: number, dir: number) => {
    setDirection(dir);
    setCurrent(index);
  }, []);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, -1);
  }, [current, goTo]);

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, 1);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "min(90vh, 700px)" }}
      data-ocid="hero.panel"
    >
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={slide.id}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-0"
          style={{ background: slide.bg }}
        >
          {/* Subtle texture overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 70% 50%, rgba(255,255,255,0.04) 0%, transparent 70%)",
            }}
          />

          {/* Content */}
          <div className="relative h-full max-w-screen-xl mx-auto px-6 md:px-12 flex items-center">
            <div className="max-w-lg">
              {/* Badge */}
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
                className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase px-3 py-1.5 mb-6 border"
                style={{
                  borderColor: `${slide.accentColor}60`,
                  color: slide.accentColor,
                }}
              >
                {slide.badge}
              </motion.span>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="font-display font-bold tracking-tight leading-[1.05] mb-6"
                style={{
                  fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
                  color: slide.textColor,
                  whiteSpace: "pre-line",
                }}
              >
                {slide.headline}
              </motion.h1>

              {/* Subhead */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.45 }}
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-10"
                style={{ color: `${slide.textColor}99` }}
              >
                {slide.subhead}
              </motion.p>

              {/* CTA */}
              <motion.a
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                href={slide.ctaHref}
                data-ocid="hero.primary_button"
                className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-8 py-4 transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: slide.accentColor,
                  color:
                    slide.accentColor === "#F4F1EC" ||
                    slide.accentColor === "#C8B8A8"
                      ? "#0F0F0F"
                      : "#F4F1EC",
                }}
              >
                {slide.cta}
              </motion.a>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Prev/Next Arrows */}
      <button
        type="button"
        onClick={prev}
        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-white/30 text-white/80 hover:bg-white/10 transition-colors z-10"
        aria-label="Previous slide"
        data-ocid="hero.pagination_prev"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-white/30 text-white/80 hover:bg-white/10 transition-colors z-10"
        aria-label="Next slide"
        data-ocid="hero.pagination_next"
      >
        <ChevronRight size={18} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {slides.map((s, i) => (
          <button
            type="button"
            key={s.id}
            onClick={() => goTo(i, i > current ? 1 : -1)}
            aria-label={`Go to slide ${i + 1}`}
            data-ocid="hero.toggle"
            className="transition-all duration-300"
          >
            <span
              className="block rounded-full transition-all duration-300"
              style={{
                width: i === current ? "24px" : "6px",
                height: "6px",
                background:
                  i === current
                    ? "rgba(255,255,255,0.9)"
                    : "rgba(255,255,255,0.4)",
              }}
            />
          </button>
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-6 right-6 text-white/50 text-[11px] tracking-widest font-semibold">
        {String(current + 1).padStart(2, "0")} /{" "}
        {String(slides.length).padStart(2, "0")}
      </div>
    </section>
  );
}
