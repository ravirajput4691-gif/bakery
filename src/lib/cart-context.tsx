"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { CartItem } from "@/types";

const CART_STORAGE_KEY = "cupins_cart_v1";

interface AddToCartInput {
  productId: string;
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  variantLabel?: string;
  specialInstructions?: string;
  lineId: string;
}

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (input: AddToCartInput) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  itemCount: number;
  isHydrated: boolean;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load from localStorage on mount (client-only). This intentionally runs
  // in an effect rather than a useState lazy initializer: localStorage is
  // unavailable during SSR, so reading it during initial render would make
  // the client's first render diverge from the server-rendered HTML and
  // trigger a hydration mismatch. Reading it post-mount, then re-rendering
  // once via isHydrated, is the standard SSR-safe pattern for this case.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect -- see comment above
          setItems(parsed);
        }
      }
    } catch {
      // Corrupt cart data — ignore and start fresh rather than crash the app.
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist to localStorage whenever items change (after initial hydration)
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage might be full or unavailable (private browsing) — fail silently.
    }
  }, [items, isHydrated]);

  const addItem = useCallback((input: AddToCartInput) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === input.lineId);
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + input.quantity,
        };
        return next;
      }
      const newItem: CartItem = {
        id: input.lineId,
        productId: input.productId,
        slug: input.slug,
        name: input.name,
        image: input.image,
        unitPrice: input.unitPrice,
        quantity: input.quantity,
        variantLabel: input.variantLabel,
        specialInstructions: input.specialInstructions,
      };
      return [...prev, newItem];
    });
    setIsDrawerOpen(true);
  }, []);

  const removeItem = useCallback((lineId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== lineId));
  }, []);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.id !== lineId);
      }
      return prev.map((item) =>
        item.id === lineId ? { ...item, quantity } : item
      );
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value: CartContextValue = {
    items,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    itemCount,
    isHydrated,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
