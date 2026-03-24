import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const categories = [
  {
    key: "women",
    label: "WOMEN",
    subtitle: "Effortless & refined",
    href: "#women",
    bg: "linear-gradient(160deg, #C8B8A8 0%, #A89878 100%)",
    detailColor: "#FFFFFF",
    heightClass: "h-[420px] md:h-[500px]",
    decorLines: [
      { id: "w1", top: "12%", left: "8%", width: "32px", height: "1px" },
      { id: "w2", top: "18%", left: "8%", width: "20px", height: "1px" },
    ],
  },
  {
    key: "men",
    label: "MEN",
    subtitle: "Sharp & considered",
    href: "#men",
    bg: "linear-gradient(160deg, #3C3C44 0%, #1C1C24 100%)",
    detailColor: "#C8B8A8",
    heightClass: "h-[420px] md:h-[500px]",
    decorLines: [
      { id: "m1", top: "12%", left: "8%", width: "32px", height: "1px" },
      { id: "m2", top: "18%", left: "8%", width: "20px", height: "1px" },
    ],
  },
  {
    key: "accessories",
    label: "ACCESSORIES",
    subtitle: "The finishing touch",
    href: "#accessories",
    bg: "linear-gradient(160deg, #9DB5A8 0%, #5A7A6A 100%)",
    detailColor: "#FFFFFF",
    heightClass: "h-[420px] md:h-[500px]",
    decorLines: [
      { id: "a1", top: "12%", left: "8%", width: "32px", height: "1px" },
      { id: "a2", top: "18%", left: "8%", width: "20px", height: "1px" },
    ],
  },
  {
    key: "shoes",
    label: "SHOES",
    subtitle: "Walk in confidence",
    href: "#shoes",
    bg: "linear-gradient(160deg, #C5A882 0%, #9A7A52 100%)",
    detailColor: "#FFFFFF",
    heightClass: "h-[420px] md:h-[500px]",
    decorLines: [
      { id: "s1", top: "12%", left: "8%", width: "32px", height: "1px" },
      { id: "s2", top: "18%", left: "8%", width: "20px", height: "1px" },
    ],
  },
];

export function ShopByCategory() {
  return (
    <section
      className="py-16 md:py-24 px-4 md:px-8 max-w-screen-xl mx-auto"
      id="women"
      data-ocid="categories.section"
    >
      {/* Section header */}
      <div className="text-center mb-12">
        <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground mb-3">
          Explore
        </p>
        <h2 className="text-2xl md:text-3xl font-bold tracking-[0.12em] uppercase text-foreground">
          SHOP BY CATEGORY
        </h2>
        <div className="mt-4 mx-auto w-12 h-px bg-border" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {categories.map((cat, index) => (
          <motion.a
            key={cat.key}
            href={cat.href}
            data-ocid={`categories.item.${index + 1}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className={`group relative overflow-hidden ${cat.heightClass} cursor-pointer block`}
            style={{ background: cat.bg }}
          >
            {/* Decorative lines */}
            {cat.decorLines.map((line) => (
              <div
                key={line.id}
                className="absolute opacity-40 transition-opacity duration-300 group-hover:opacity-70"
                style={{
                  top: line.top,
                  left: line.left,
                  width: line.width,
                  height: line.height,
                  background: cat.detailColor,
                }}
              />
            ))}

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

            {/* Radial light */}
            <div
              className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500"
              style={{
                background:
                  "radial-gradient(ellipse at center 30%, rgba(255,255,255,0.3) 0%, transparent 65%)",
              }}
            />

            {/* Bottom text overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
              <div
                className="w-8 h-px mb-3 transition-all duration-300 group-hover:w-12"
                style={{ background: `${cat.detailColor}80` }}
              />
              <h3
                className="text-base md:text-lg font-bold tracking-[0.15em] uppercase mb-1"
                style={{ color: cat.detailColor }}
              >
                {cat.label}
              </h3>
              <p
                className="text-[11px] tracking-wider mb-4 font-medium"
                style={{ color: `${cat.detailColor}80` }}
              >
                {cat.subtitle}
              </p>
              <span
                className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase border px-3 py-1.5 transition-all duration-300 group-hover:gap-3"
                style={{
                  borderColor: `${cat.detailColor}50`,
                  color: cat.detailColor,
                }}
              >
                SHOP NOW
                <ArrowRight size={10} />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
