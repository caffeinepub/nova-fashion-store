import { ArrowRight, Instagram } from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiPinterest, SiX } from "react-icons/si";

const footerLinks = {
  about: [
    { label: "Our Story", href: "#about" },
    { label: "Careers", href: "#careers" },
    { label: "Sustainability", href: "#sustainability" },
    { label: "Press", href: "#press" },
  ],
  customerCare: [
    { label: "FAQ", href: "#faq" },
    { label: "Shipping & Delivery", href: "#shipping" },
    { label: "Returns & Exchanges", href: "#returns" },
    { label: "Size Guide", href: "#size-guide" },
    { label: "Contact Us", href: "#contact" },
  ],
  connect: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
    { label: "Newsletter", href: "#newsletter" },
    { label: "Lookbook", href: "#lookbook" },
  ],
};

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const year = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer
      className="bg-panel border-t border-border"
      data-ocid="footer.section"
    >
      {/* Main footer content */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <p className="font-store text-sm tracking-[0.18em] text-foreground mb-4">
              NOVA STORE
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs mb-6">
              Modern fashion for the thoughtfully dressed. Premium quality,
              minimal aesthetics, crafted for everyday life.
            </p>

            {/* Newsletter */}
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-foreground mb-3">
              Newsletter
            </p>
            {subscribed ? (
              <p
                className="text-xs text-muted-foreground"
                data-ocid="footer.success_state"
              >
                Thanks for subscribing! 🎉
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex"
                data-ocid="footer.panel"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 min-w-0 text-xs px-4 py-3 bg-background border border-border focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
                  data-ocid="footer.input"
                />
                <button
                  type="submit"
                  className="bg-foreground text-background text-[10px] font-bold tracking-[0.15em] uppercase px-4 py-3 hover:bg-foreground/90 transition-colors flex items-center gap-1.5 shrink-0"
                  data-ocid="footer.submit_button"
                >
                  SUBSCRIBE <ArrowRight size={10} />
                </button>
              </form>
            )}
          </div>

          {/* About */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-foreground mb-5">
              ABOUT
            </p>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-ocid="footer.link"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-foreground mb-5">
              CUSTOMER CARE
            </p>
            <ul className="space-y-3">
              {footerLinks.customerCare.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-ocid="footer.link"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-foreground mb-5">
              CONNECT
            </p>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-ocid="footer.link"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.link"
              aria-label="Instagram"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Instagram size={15} strokeWidth={1.5} />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.link"
              aria-label="Pinterest"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SiPinterest size={14} />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.link"
              aria-label="X"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SiX size={13} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.link"
              aria-label="Facebook"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SiFacebook size={14} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-[10px] text-muted-foreground text-center">
            © {year}. Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>

          {/* Payment icons */}
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-semibold tracking-widest uppercase text-muted-foreground/60">
              Accepted Payments
            </span>
            {["VISA", "MC", "AMEX", "PAYPAL"].map((card) => (
              <span
                key={card}
                className="text-[8px] font-bold tracking-wider px-1.5 py-0.5 border border-border text-muted-foreground/60"
              >
                {card}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
