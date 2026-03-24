import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const marqueeItems = [
  "NEW ARRIVALS",
  "SPRING / SUMMER '26",
  "FREE SHIPPING ON ORDERS OVER $150",
  "WOMEN",
  "MEN",
  "ACCESSORIES",
  "SHOES",
  "NEW ARRIVALS",
  "SPRING / SUMMER '26",
  "FREE SHIPPING ON ORDERS OVER $150",
];

const doubled = [...marqueeItems, ...marqueeItems];

export function NewArrivalsStrip() {
  return (
    <div
      className="bg-foreground text-background py-2.5 overflow-hidden"
      data-ocid="strip.panel"
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="flex items-center gap-8 whitespace-nowrap w-max"
      >
        {doubled.map((item, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static marquee list never reorders
          <span key={i} className="flex items-center gap-8">
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase">
              {item}
            </span>
            <ArrowRight size={8} className="opacity-50" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
