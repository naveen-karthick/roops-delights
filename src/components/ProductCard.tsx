"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact" | "horizontal";
}

export function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  if (variant === "horizontal") {
    return (
      <Link
        href={`/menu/${product.id}`}
        className="bg-surface-container-high rounded-xl overflow-hidden flex flex-row items-center border border-outline-variant/20 hover:border-primary/30 transition-colors"
      >
        <div className="w-1/3 h-40 relative shrink-0">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
        <div className="w-2/3 p-4">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-headline-sm text-primary">{product.name}</h3>
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="font-label-md bg-secondary/10 text-secondary px-2 py-0.5 rounded text-[10px]"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="font-body-sm text-on-surface-variant mb-2 line-clamp-2">
            {product.description}
          </p>
          <div className="flex justify-between items-center">
            <span className="font-label-lg text-primary">{formatPrice(product.price)}</span>
            <button
              type="button"
              onClick={handleAdd}
              className="text-primary flex items-center gap-1 font-label-lg"
            >
              <span className="material-symbols-outlined text-[20px]">add_circle</span>
              Add
            </button>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={`/menu/${product.id}`}
        className="flex-none w-48 bg-surface-container-high rounded-xl p-4 snap-center border border-outline-variant/20"
      >
        <div className="w-full aspect-square rounded-full overflow-hidden mb-3 border-2 border-primary/10 relative">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
        <h4 className="font-label-lg text-primary text-center">{product.name}</h4>
        <p className="text-center text-[12px] text-on-surface-variant mb-2 line-clamp-2">
          {product.description}
        </p>
        <div className="flex justify-center">
          <span className="font-label-lg text-primary">{formatPrice(product.price)}</span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/menu/${product.id}`}
      className="bg-surface-container-lowest rounded-xl overflow-hidden card-zoom transition-all duration-300 border border-outline-variant/30 shadow-sm block"
    >
      <div className="h-48 overflow-hidden relative">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500"
        />
        {product.tags.map((tag) => (
          <div
            key={tag}
            className="absolute top-3 right-3 bg-secondary/90 text-on-secondary font-label-lg px-2 py-1 rounded-full backdrop-blur-sm text-[10px]"
          >
            {tag}
          </div>
        ))}
      </div>
      <div className="p-4 flex flex-col items-center text-center">
        <h3 className="font-headline-sm text-primary mb-1">{product.name}</h3>
        <p className="font-body-md text-on-surface-variant mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="w-full flex items-center justify-between mt-auto">
          <span className="font-headline-sm text-primary">{formatPrice(product.price)}</span>
          <button
            type="button"
            onClick={handleAdd}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all active:scale-90 ${
              added ? "bg-secondary text-on-secondary" : "bg-primary text-on-primary"
            }`}
            aria-label={`Add ${product.name} to cart`}
          >
            <span className="material-symbols-outlined">{added ? "check" : "add"}</span>
          </button>
        </div>
      </div>
    </Link>
  );
}
