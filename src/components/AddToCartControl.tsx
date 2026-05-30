"use client";

import { useCart } from "@/context/CartContext";

interface AddToCartControlProps {
  productId: string;
  variant?: "icon" | "pill" | "inline";
  className?: string;
}

function QuantityStepper({
  quantity,
  onDecrement,
  onIncrement,
  size = "md",
  className = "",
}: {
  quantity: number;
  onDecrement: (e: React.MouseEvent) => void;
  onIncrement: (e: React.MouseEvent) => void;
  size?: "sm" | "md";
  className?: string;
}) {
  const btnSize = size === "sm" ? "w-7 h-7" : "w-8 h-8";
  const iconSize = size === "sm" ? "text-[18px]" : "text-[20px]";
  const qtyClass = size === "sm" ? "font-label-md text-sm min-w-[1.25rem]" : "font-label-lg min-w-[1.5rem]";

  return (
    <div
      className={`flex items-center bg-surface-container-lowest rounded-full border border-primary/25 shadow-sm ${className}`}
      onClick={(e) => e.stopPropagation()}
      role="group"
      aria-label={`Quantity: ${quantity}`}
    >
      <button
        type="button"
        onClick={onDecrement}
        className={`${btnSize} flex items-center justify-center text-primary rounded-full hover:bg-primary/10 active:scale-90 transition-all`}
        aria-label="Decrease quantity"
      >
        <span className={`material-symbols-outlined ${iconSize}`}>remove</span>
      </button>
      <span className={`${qtyClass} text-primary font-semibold text-center px-1 select-none`}>
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        className={`${btnSize} flex items-center justify-center text-primary rounded-full hover:bg-primary/10 active:scale-90 transition-all`}
        aria-label="Increase quantity"
      >
        <span className={`material-symbols-outlined ${iconSize}`}>add</span>
      </button>
    </div>
  );
}

export function AddToCartControl({
  productId,
  variant = "icon",
  className = "",
}: AddToCartControlProps) {
  const { items, addItem, updateQuantity } = useCart();
  const cartQty = items.find((i) => i.productId === productId)?.quantity ?? 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(productId);
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    updateQuantity(productId, cartQty + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    updateQuantity(productId, cartQty - 1);
  };

  if (variant === "inline") {
    if (cartQty > 0) {
      return (
        <QuantityStepper
          quantity={cartQty}
          onDecrement={handleDecrement}
          onIncrement={handleIncrement}
          className={className}
        />
      );
    }
    return (
      <button
        type="button"
        onClick={handleAdd}
        className={`px-4 py-2 font-label-lg text-primary ${className}`}
      >
        Add
      </button>
    );
  }

  if (variant === "pill") {
    if (cartQty > 0) {
      return (
        <QuantityStepper
          quantity={cartQty}
          onDecrement={handleDecrement}
          onIncrement={handleIncrement}
          size="sm"
          className={className}
        />
      );
    }
    return (
      <button
        type="button"
        onClick={handleAdd}
        className={`text-primary flex items-center gap-1 font-label-lg active:scale-95 transition-transform ${className}`}
      >
        <span className="material-symbols-outlined text-[20px]">add_circle</span>
        Add
      </button>
    );
  }

  // Default card icon variant
  if (cartQty > 0) {
    return (
      <QuantityStepper
        quantity={cartQty}
        onDecrement={handleDecrement}
        onIncrement={handleIncrement}
        size="sm"
        className={className}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all active:scale-90 bg-primary text-on-primary ${className}`}
      aria-label="Add to cart"
    >
      <span className="material-symbols-outlined">add</span>
    </button>
  );
}

export function useCartQuantity(productId: string) {
  const { items } = useCart();
  return items.find((i) => i.productId === productId)?.quantity ?? 0;
}
