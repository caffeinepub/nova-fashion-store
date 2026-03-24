import { Heart, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend";
import { useCart } from "../context/CartContext";
import { useFeaturedProducts } from "../hooks/useQueries";
import { getProductColor } from "../lib/productColors";
import { staticProducts } from "../lib/staticProducts";

function formatPrice(price: bigint): string {
  return `$${(Number(price) / 100).toFixed(2)}`;
}

const skeletonKeys = [
  "sk-0",
  "sk-1",
  "sk-2",
  "sk-3",
  "sk-4",
  "sk-5",
  "sk-6",
  "sk-7",
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [hovering, setHovering] = useState(false);
  const color = getProductColor(index);
  const hasDiscount = product.originalPrice > product.price;

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart`, { duration: 2000 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.07 }}
      className="group relative"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      data-ocid={`products.item.${index + 1}`}
    >
      {/* Product Image Placeholder */}
      <div
        className="relative overflow-hidden mb-3"
        style={{ background: color.bg, aspectRatio: "3/4" }}
      >
        {/* Subtle texture */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse at 30% 30%, rgba(255,255,255,0.4) 0%, transparent 65%)",
          }}
        />

        {/* Fashion-forward geometric accent */}
        <div
          className="absolute bottom-8 right-6 w-16 h-16 rounded-full opacity-20"
          style={{ background: color.accent }}
        />
        <div
          className="absolute top-10 left-4 w-8 h-32 opacity-10"
          style={{ background: color.accent }}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-foreground text-background text-[9px] font-bold tracking-widest uppercase px-2 py-1">
              NEW
            </span>
          )}
          {hasDiscount && (
            <span className="bg-[#C27A6A] text-white text-[9px] font-bold tracking-widest uppercase px-2 py-1">
              SALE
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-background/80 hover:bg-background transition-colors"
          aria-label="Add to wishlist"
          data-ocid="products.toggle"
        >
          <Heart
            size={14}
            strokeWidth={1.5}
            className={
              isWishlisted ? "fill-[#C27A6A] text-[#C27A6A]" : "text-foreground"
            }
          />
        </button>

        {/* Add to Cart - appears on hover */}
        <motion.div
          initial={false}
          animate={{ y: hovering ? 0 : 12, opacity: hovering ? 1 : 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="absolute bottom-0 left-0 right-0"
        >
          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-2 bg-foreground text-background text-[10px] font-bold tracking-[0.18em] uppercase py-3 hover:bg-foreground/90 transition-colors"
            data-ocid="products.secondary_button"
          >
            <ShoppingBag size={12} strokeWidth={1.5} />
            ADD TO CART
          </button>
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="space-y-1">
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
          {product.category}
        </p>
        <h3 className="text-sm font-medium text-foreground leading-snug">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 pt-0.5">
          <span className="text-sm font-semibold text-foreground">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function FeaturedProducts() {
  const { data: featuredProducts, isLoading } = useFeaturedProducts();
  const products = (
    featuredProducts && featuredProducts.length > 0
      ? featuredProducts
      : staticProducts
  ).slice(0, 8);

  return (
    <section
      className="py-16 md:py-24 px-4 md:px-8 max-w-screen-xl mx-auto"
      data-ocid="products.section"
    >
      {/* Section header */}
      <div className="text-center mb-12">
        <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground mb-3">
          Hand-picked
        </p>
        <h2 className="text-2xl md:text-3xl font-bold tracking-[0.12em] uppercase text-foreground">
          FEATURED PRODUCTS
        </h2>
        <div className="mt-4 mx-auto w-12 h-px bg-border" />
      </div>

      {isLoading ? (
        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10"
          data-ocid="products.loading_state"
        >
          {skeletonKeys.map((k) => (
            <div key={k} className="animate-pulse">
              <div className="bg-border mb-3" style={{ aspectRatio: "3/4" }} />
              <div className="h-3 bg-border rounded mb-2 w-1/2" />
              <div className="h-4 bg-border rounded mb-2" />
              <div className="h-4 bg-border rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
          {products.map((product, index) => (
            <ProductCard
              key={String(product.id)}
              product={product}
              index={index}
            />
          ))}
        </div>
      )}

      <div className="mt-14 text-center">
        <a
          href="#new-in"
          data-ocid="products.primary_button"
          className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-10 py-4 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
        >
          VIEW ALL PRODUCTS
        </a>
      </div>
    </section>
  );
}
