"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { CartItem } from "@/types";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  hydrated: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  closeCartSilently: () => void;
  toggleCart: () => void;
  addItem: (productId: string, quantity?: number, giftNote?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateGiftNote: (productId: string, giftNote: string) => void;
  clearCart: () => void;
  getItemQuantity: (productId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

const CART_KEY = "roops_delights_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const historyPushedRef = useRef(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const closeCartSilently = useCallback(() => {
    setIsOpen(false);
    if (historyPushedRef.current) {
      historyPushedRef.current = false;
      // Replace instead of back — avoids iOS navigating away from checkout
      window.history.replaceState(null, "");
    }
  }, []);

  const closeCart = useCallback(() => {
    setIsOpen(false);
    if (historyPushedRef.current) {
      historyPushedRef.current = false;
      window.history.back();
    }
  }, []);

  const openCart = useCallback(() => {
    setIsOpen(true);
    if (!historyPushedRef.current) {
      window.history.pushState({ cartDrawer: true }, "");
      historyPushedRef.current = true;
    }
  }, []);

  const toggleCart = useCallback(() => {
    setIsOpen((prev) => {
      if (prev) {
        if (historyPushedRef.current) {
          historyPushedRef.current = false;
          window.history.back();
        }
        return false;
      }
      if (!historyPushedRef.current) {
        window.history.pushState({ cartDrawer: true }, "");
        historyPushedRef.current = true;
      }
      return true;
    });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      if (historyPushedRef.current) {
        historyPushedRef.current = false;
        setIsOpen(false);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Ensure body scroll is restored when drawer closes (iOS fix)
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  const addItem = useCallback(
    (productId: string, quantity = 1, giftNote?: string) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === productId
              ? {
                  ...i,
                  quantity: i.quantity + quantity,
                  giftNote: giftNote ?? i.giftNote,
                }
              : i
          );
        }
        return [...prev, { productId, quantity, giftNote }];
      });
      openCart();
    },
    [openCart]
  );

  const getItemQuantity = useCallback(
    (productId: string) => items.find((i) => i.productId === productId)?.quantity ?? 0,
    [items]
  );

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  }, []);

  const updateGiftNote = useCallback((productId: string, giftNote: string) => {
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, giftNote } : i))
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(() => {
    // Subtotal calculated client-side; server validates on order
    return items.reduce((sum, i) => sum + i.quantity, 0);
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      hydrated,
      isOpen,
      openCart,
      closeCart,
      closeCartSilently,
      toggleCart,
      addItem,
      removeItem,
      updateQuantity,
      updateGiftNote,
      clearCart,
      getItemQuantity,
    }),
    [
      items,
      itemCount,
      subtotal,
      hydrated,
      isOpen,
      openCart,
      closeCart,
      closeCartSilently,
      toggleCart,
      addItem,
      removeItem,
      updateQuantity,
      updateGiftNote,
      clearCart,
      getItemQuantity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
