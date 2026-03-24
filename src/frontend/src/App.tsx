import { Toaster } from "@/components/ui/sonner";
import { CartDrawer } from "./components/CartDrawer";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroSlider } from "./components/HeroSlider";
import { NewArrivalsStrip } from "./components/NewArrivalsStrip";
import { ShopByCategory } from "./components/ShopByCategory";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1" id="home">
          <HeroSlider />
          <NewArrivalsStrip />
          <ShopByCategory />

          {/* Divider */}
          <div className="max-w-screen-xl mx-auto px-4 md:px-8">
            <div className="h-px bg-border" />
          </div>

          <FeaturedProducts />

          {/* Editorial band */}
          <section className="bg-foreground text-background py-20 px-4">
            <div className="max-w-screen-xl mx-auto text-center">
              <p className="text-[10px] font-bold tracking-[0.35em] uppercase text-background/50 mb-4">
                New Season
              </p>
              <h2
                className="font-display font-bold tracking-tight mb-6"
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  lineHeight: 1.1,
                }}
              >
                SPRING / SUMMER '26
              </h2>
              <p className="text-sm text-background/60 max-w-md mx-auto mb-10 leading-relaxed">
                Refined basics and statement pieces for the modern wardrobe.
                Minimal effort, maximum impact.
              </p>
              <a
                href="#new-in"
                data-ocid="editorial.primary_button"
                className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-10 py-4 border border-background/40 text-background hover:bg-background hover:text-foreground transition-colors"
              >
                EXPLORE COLLECTION
              </a>
            </div>
          </section>
        </main>

        <Footer />
        <CartDrawer />
        <Toaster position="bottom-left" />
      </div>
    </CartProvider>
  );
}
