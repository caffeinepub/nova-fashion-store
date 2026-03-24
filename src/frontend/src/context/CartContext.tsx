import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import type { Product } from "../backend";
import { useActor } from "../hooks/useActor";

interface CartContextValue {
  cartCount: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: bigint) => void;
  updateQuantity: (productId: bigint, quantity: number) => void;
  cartItems: CartDisplayItem[];
  subtotal: number;
  isLoading: boolean;
}

export interface CartDisplayItem {
  product: Product;
  quantity: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { data: cartData, isLoading: cartLoading } = useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      if (!actor) return { items: [] };
      return actor.getCart();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: false,
  });

  const { data: allProducts } = useQuery({
    queryKey: ["allProducts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });

  const addMutation = useMutation({
    mutationFn: async ({
      productId,
      quantity,
    }: { productId: bigint; quantity: bigint }) => {
      if (!actor) throw new Error("No actor");
      await actor.addToCart(productId, quantity);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: async (productId: bigint) => {
      if (!actor) throw new Error("No actor");
      await actor.removeFromCart(productId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({
      productId,
      quantity,
    }: { productId: bigint; quantity: bigint }) => {
      if (!actor) throw new Error("No actor");
      await actor.updateQuantity(productId, quantity);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const cartItems: CartDisplayItem[] = (cartData?.items ?? [])
    .map((item) => {
      const product = allProducts?.find((p) => p.id === item.productId);
      return product ? { product, quantity: Number(item.quantity) } : null;
    })
    .filter(Boolean) as CartDisplayItem[];

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0,
  );

  const addToCart = useCallback(
    (product: Product) => {
      addMutation.mutate({ productId: product.id, quantity: 1n });
      setIsCartOpen(true);
    },
    [addMutation],
  );

  const removeFromCart = useCallback(
    (productId: bigint) => {
      removeMutation.mutate(productId);
    },
    [removeMutation],
  );

  const updateQuantity = useCallback(
    (productId: bigint, quantity: number) => {
      if (quantity <= 0) {
        removeMutation.mutate(productId);
      } else {
        updateMutation.mutate({ productId, quantity: BigInt(quantity) });
      }
    },
    [removeMutation, updateMutation],
  );

  return (
    <CartContext.Provider
      value={{
        cartCount,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        cartItems,
        subtotal,
        isLoading: cartLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
