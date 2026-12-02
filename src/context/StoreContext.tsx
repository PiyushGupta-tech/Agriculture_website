"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/data/products";
import { pricingForSize } from "@/lib/pricing";

export type CartItem = {
  product: Product;
  quantity: number;
  size: string;
  /** Unit selling price for the chosen pack size */
  unitPrice: number;
  /** Unit MRP for the chosen pack size */
  unitMrp: number;
};

function withUnitPricing(product: Product, size: string) {
  const pricing = pricingForSize(product, size);
  return { unitPrice: pricing.price, unitMrp: pricing.mrp };
}

type StoreContextValue = {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product, size?: string, qty?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQty: (productId: string, size: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
};

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "bighaat_cart";
const WISHLIST_KEY = "bighaat_wishlist";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem(CART_KEY);
      const w = localStorage.getItem(WISHLIST_KEY);
      if (c) {
        const parsed = JSON.parse(c) as CartItem[];
        // Backfill unit prices for older cart entries
        setCart(
          parsed.map((item) => {
            if (typeof item.unitPrice === "number" && typeof item.unitMrp === "number") {
              return item;
            }
            const units = withUnitPricing(item.product, item.size);
            return { ...item, ...units };
          })
        );
      }
      if (w) setWishlist(JSON.parse(w));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const addToCart = useCallback((product: Product, size?: string, qty = 1) => {
    const chosen = size || product.size;
    const units = withUnitPricing(product, chosen);
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === chosen);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + qty,
          unitPrice: units.unitPrice,
          unitMrp: units.unitMrp,
        };
        return next;
      }
      return [...prev, { product, quantity: qty, size: chosen, ...units }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string, size: string) => {
    setCart((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
  }, []);

  const updateQty = useCallback((productId: string, size: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.product.id === productId && i.size === size ? { ...i, quantity: qty } : i
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      return exists ? prev.filter((p) => p.id !== product.id) : [...prev, product];
    });
  }, []);

  const isInWishlist = useCallback(
    (productId: string) => wishlist.some((p) => p.id === productId),
    [wishlist]
  );

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);
  const cartTotal = useMemo(
    () =>
      cart.reduce((s, i) => {
        const unit =
          typeof i.unitPrice === "number"
            ? i.unitPrice
            : pricingForSize(i.product, i.size).price;
        return s + unit * i.quantity;
      }, 0),
    [cart]
  );
  const wishlistCount = wishlist.length;

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isInWishlist,
      cartCount,
      cartTotal,
      wishlistCount,
    }),
    [
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isInWishlist,
      cartCount,
      cartTotal,
      wishlistCount,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
