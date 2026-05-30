"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const pathname = usePathname();
  const { items, isOpen, closeCart, closeCartSilently, updateQuantity, removeItem, itemCount } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [mounted, setMounted] = useState(false);
  const [slideIn, setSlideIn] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products ?? []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (pathname === "/cart") closeCartSilently();
  }, [pathname, closeCartSilently]);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      setSlideIn(false);
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setSlideIn(true));
      });
      return () => cancelAnimationFrame(frame);
    }
    setSlideIn(false);
  }, [isOpen]);

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget) return;
    if (!isOpen && !slideIn) setMounted(false);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    closeCart();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 80) closeCart();
    touchStartX.current = null;
  };

  const cartProducts = useMemo(() => {
    return items
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return { ...item, product };
      })
      .filter(Boolean) as Array<{
      productId: string;
      quantity: number;
      giftNote?: string;
      product: Product;
    }>;
  }, [items, products]);

  const subtotal = cartProducts.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );

  if (pathname.startsWith("/admin") || pathname === "/cart") return null;
  if (!mounted) return null;

  const isVisible = slideIn && isOpen;

  return (
    <>
      <div
        className={`fixed top-16 left-0 right-0 bottom-0 z-[60] bg-primary-container/40 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleBackdropClick}
        aria-hidden={!isVisible}
      />

      <aside
        className={`fixed top-0 right-0 z-[70] h-full w-full max-w-md bg-surface-container-lowest shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${
          isVisible ? "translate-x-0" : "translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
        onTransitionEnd={handleTransitionEnd}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-hidden={!isVisible}
        aria-label="Shopping cart"
        role="dialog"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-outline-variant/30 shrink-0">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              shopping_bag
            </span>
            <h2 className="font-headline-sm text-primary">Your Basket</h2>
            {itemCount > 0 && (
              <span className="bg-primary text-on-primary text-[11px] font-bold px-2 py-0.5 rounded-full">
                {itemCount}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              closeCart();
            }}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors active:scale-95"
            aria-label="Close cart"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 overscroll-contain">
          {cartProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <span className="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-4">
                shopping_basket
              </span>
              <p className="font-headline-sm text-on-surface-variant mb-2">Your basket is empty</p>
              <p className="font-body-sm text-on-surface-variant/70 mb-6">
                Add something delicious from our menu!
              </p>
              <Link
                href="/menu"
                onClick={(e) => {
                  e.stopPropagation();
                  closeCartSilently();
                }}
                className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-label-lg active:scale-95 transition-transform"
              >
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {cartProducts.map(({ product, quantity, productId }) => (
                <div
                  key={productId}
                  className="clay-card rounded-xl p-3 flex items-center gap-3"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container relative shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h3 className="font-label-lg text-on-surface truncate">{product.name}</h3>
                    <p className="font-label-md text-on-surface-variant/70 mb-2">
                      {formatPrice(product.price)}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center bg-surface-container-low rounded-full px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(productId, quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-primary"
                        >
                          <span className="material-symbols-outlined text-[18px]">remove</span>
                        </button>
                        <span className="px-2 font-label-md min-w-[1.5rem] text-center">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(productId, quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-primary"
                        >
                          <span className="material-symbols-outlined text-[18px]">add</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(productId)}
                        className="text-error/70 hover:text-error transition-colors"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartProducts.length > 0 && (
          <div className="shrink-0 border-t border-outline-variant/30 px-5 py-4 pb-6 md:pb-4 bg-surface-container-lowest">
            <div className="flex justify-between items-center mb-4">
              <span className="font-headline-sm text-on-surface">Subtotal</span>
              <span className="font-headline-sm text-primary">{formatPrice(subtotal)}</span>
            </div>
            <Link
              href="/cart"
              onClick={(e) => {
                e.stopPropagation();
                closeCartSilently();
              }}
              className="block w-full bg-primary text-on-primary py-3.5 rounded-xl font-label-lg text-center shadow-md hover:bg-primary-container transition-colors active:scale-[0.98]"
            >
              Proceed to Checkout
            </Link>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                closeCart();
              }}
              className="block w-full mt-2 py-2 font-label-md text-on-surface-variant hover:text-primary transition-colors text-center"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
