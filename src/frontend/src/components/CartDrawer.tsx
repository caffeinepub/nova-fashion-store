import { ArrowRight, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "../context/CartContext";

function formatPrice(price: number): string {
  return `$${(price / 100).toFixed(2)}`;
}

export function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cartItems,
    removeFromCart,
    updateQuantity,
    subtotal,
    cartCount,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-foreground/30 z-50 backdrop-blur-[2px]"
            onClick={closeCart}
            data-ocid="cart.modal"
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-background border-l border-border z-50 flex flex-col"
            data-ocid="cart.sheet"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border bg-panel">
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={16} strokeWidth={1.5} />
                <span className="text-sm font-bold tracking-[0.12em] uppercase">
                  Your Cart
                </span>
                {cartCount > 0 && (
                  <span className="text-xs text-muted-foreground">
                    ({cartCount} {cartCount === 1 ? "item" : "items"})
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="w-8 h-8 flex items-center justify-center hover:bg-border/60 transition-colors"
                aria-label="Close cart"
                data-ocid="cart.close_button"
              >
                <X size={16} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {cartItems.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-full gap-4 px-8 text-center"
                  data-ocid="cart.empty_state"
                >
                  <ShoppingBag
                    size={40}
                    strokeWidth={1}
                    className="text-border"
                  />
                  <p className="text-sm font-medium text-muted-foreground">
                    Your cart is empty
                  </p>
                  <p className="text-xs text-muted-foreground/70">
                    Add items to get started
                  </p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-4 text-xs font-bold tracking-[0.18em] uppercase underline underline-offset-4 hover:no-underline transition-all"
                    data-ocid="cart.secondary_button"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {cartItems.map((item, index) => (
                    <li
                      key={String(item.product.id)}
                      className="px-6 py-5 flex gap-4"
                      data-ocid={`cart.item.${index + 1}`}
                    >
                      {/* Product placeholder image */}
                      <div
                        className="w-20 h-24 shrink-0 relative overflow-hidden"
                        style={{
                          background: `hsl(${(Number(item.product.id) * 37) % 360}, 25%, 75%)`,
                        }}
                      >
                        <div
                          className="absolute inset-0 opacity-20"
                          style={{
                            background:
                              "radial-gradient(ellipse at 30% 30%, rgba(255,255,255,0.5) 0%, transparent 70%)",
                          }}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-semibold tracking-widest uppercase text-muted-foreground mb-0.5">
                          {item.product.category}
                        </p>
                        <p className="text-sm font-medium text-foreground leading-snug mb-3 truncate">
                          {item.product.name}
                        </p>

                        <div className="flex items-center justify-between">
                          {/* Quantity controls */}
                          <div className="flex items-center border border-border">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1,
                                )
                              }
                              className="w-7 h-7 flex items-center justify-center hover:bg-panel transition-colors"
                              aria-label="Decrease quantity"
                              data-ocid="cart.secondary_button"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="w-8 h-7 flex items-center justify-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1,
                                )
                              }
                              className="w-7 h-7 flex items-center justify-center hover:bg-panel transition-colors"
                              aria-label="Increase quantity"
                              data-ocid="cart.secondary_button"
                            >
                              <Plus size={11} />
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold">
                              {formatPrice(
                                Number(item.product.price) * item.quantity,
                              )}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-muted-foreground hover:text-foreground transition-colors"
                              aria-label="Remove item"
                              data-ocid="cart.delete_button"
                            >
                              <X size={13} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-border px-6 py-6 space-y-4 bg-panel">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-muted-foreground">
                    Subtotal
                  </span>
                  <span className="font-bold text-base">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground/70">
                  Shipping & taxes calculated at checkout
                </p>
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-2 bg-foreground text-background text-xs font-bold tracking-[0.18em] uppercase py-4 hover:bg-foreground/90 transition-colors"
                  data-ocid="cart.primary_button"
                >
                  CHECKOUT
                  <ArrowRight size={13} />
                </button>
                <button
                  type="button"
                  onClick={closeCart}
                  className="w-full text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground transition-colors py-2"
                  data-ocid="cart.secondary_button"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
