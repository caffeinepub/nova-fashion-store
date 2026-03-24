import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const navLinks = [
  { label: "HOME", href: "#home" },
  { label: "NEW IN", href: "#new-in" },
  { label: "WOMEN", href: "#women" },
  { label: "MEN", href: "#men" },
  { label: "ACCESSORIES", href: "#accessories" },
  { label: "SHOES", href: "#shoes" },
];

export function Header() {
  const { cartCount, openCart } = useCart();
  const [activeLink, setActiveLink] = useState("HOME");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 bg-panel border-b border-border"
      data-ocid="header.panel"
    >
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            className="font-store text-sm md:text-base tracking-[0.18em] text-foreground shrink-0"
          >
            NOVA STORE
          </a>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-7"
            data-ocid="header.panel"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-ocid={"nav.link"}
                onClick={() => setActiveLink(link.label)}
                className={`nav-link-underline text-xs font-semibold tracking-widest uppercase text-foreground transition-colors hover:text-foreground/70 ${
                  activeLink === link.label ? "active" : ""
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-3 md:gap-4">
            <button
              type="button"
              className="hidden md:flex items-center justify-center w-9 h-9 hover:bg-border/60 rounded-sm transition-colors"
              aria-label="Search"
              data-ocid="header.search_input"
            >
              <Search size={17} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              className="hidden md:flex items-center justify-center w-9 h-9 hover:bg-border/60 rounded-sm transition-colors"
              aria-label="Account"
              data-ocid="header.button"
            >
              <User size={17} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              className="hidden md:flex items-center justify-center w-9 h-9 hover:bg-border/60 rounded-sm transition-colors"
              aria-label="Wishlist"
              data-ocid="header.button"
            >
              <Heart size={17} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={openCart}
              className="relative flex items-center justify-center w-9 h-9 hover:bg-border/60 rounded-sm transition-colors"
              aria-label="Cart"
              data-ocid="header.cart.button"
            >
              <ShoppingBag size={17} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 bg-foreground text-background text-[9px] font-bold rounded-full">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden flex items-center justify-center w-9 h-9"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              data-ocid="header.toggle"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-border bg-panel"
          >
            <nav className="flex flex-col px-4 py-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-ocid="nav.link"
                  onClick={() => {
                    setActiveLink(link.label);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-xs font-semibold tracking-widest uppercase py-3 border-b border-border/50 text-foreground ${
                    activeLink === link.label
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
