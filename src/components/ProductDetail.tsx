"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useCartQuantity } from "@/components/AddToCartControl";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const router = useRouter();
  const { addItem, updateQuantity } = useCart();
  const cartQty = useCartQuantity(product.id);
  const [quantity, setQuantity] = useState(1);
  const [giftNote, setGiftNote] = useState("");
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product.id, quantity, giftNote || undefined);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleIncrementCart = () => {
    updateQuantity(product.id, cartQty + 1);
  };

  const handleDecrementCart = () => {
    updateQuantity(product.id, cartQty - 1);
  };

  return (
    <>
      <div className="max-content">
        <section className="relative w-full aspect-[4/5] md:aspect-[21/9] max-h-[70vh] overflow-hidden">
          <Image src={product.image} alt={product.name} fill className="object-cover" priority />
          <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background to-transparent" />
          {cartQty > 0 && (
            <div className="absolute top-4 right-4 bg-primary text-on-primary font-label-lg px-3 py-1.5 rounded-full shadow-md">
              {cartQty} in cart
            </div>
          )}
        </section>

        <section className="px-margin-mobile -mt-12 relative z-10 max-w-2xl mx-auto">
          <div className="bg-surface-container-high rounded-xl p-6 shadow-sm border border-outline-variant/50">
            <div className="flex justify-between items-start mb-2">
              <h1 className="font-headline-lg text-on-surface leading-tight flex-1 pr-4">
                {product.name}
              </h1>
              <span className="font-headline-sm text-primary mt-1 shrink-0">
                {formatPrice(product.price)}
              </span>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <span
                className="material-symbols-outlined text-primary text-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
              <span className="font-label-md text-on-surface-variant">
                {product.rating} ({product.reviewCount}+ reviews)
              </span>
            </div>
            <p className="font-body-md text-on-surface-variant leading-relaxed mb-6">
              {product.longDescription}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.dietaryTags.map((tag) => (
                <span
                  key={tag}
                  className="bg-secondary-container text-on-surface px-3 py-1 rounded-full font-label-md text-[12px]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="px-margin-mobile mt-8 max-w-2xl mx-auto">
          <h2 className="font-headline-sm text-on-surface mb-3">Allergy Information</h2>
          <div className="bg-surface-container-low border border-outline-variant/50 rounded-xl p-4 flex items-start gap-4">
            <span className="material-symbols-outlined text-primary">info</span>
            <p className="font-body-md text-on-surface-variant">
              Contains{" "}
              {product.allergens.map((a, i) => (
                <span key={a}>
                  <strong>{a}</strong>
                  {i < product.allergens.length - 1 ? ", " : ". "}
                </span>
              ))}
              {product.allergyNote}
            </p>
          </div>
        </section>

        <section className="px-margin-mobile mt-8 max-w-2xl mx-auto">
          <label htmlFor="gift-note" className="font-label-lg text-on-surface-variant block mb-2">
            Add a Gift Note (Optional)
          </label>
          <textarea
            id="gift-note"
            value={giftNote}
            onChange={(e) => setGiftNote(e.target.value)}
            placeholder="Write a sweet message..."
            className="w-full bg-surface-container-highest border-b-2 border-outline focus:border-primary focus:ring-0 transition-colors p-4 font-body-md rounded-t-lg min-h-[100px] outline-none"
          />
        </section>

        <section className="px-margin-mobile mt-8 mb-24 max-w-2xl mx-auto">
          <div className="relative overflow-hidden rounded-xl bg-primary-container text-on-primary-container p-8">
            <span className="material-symbols-outlined mb-3 text-on-primary-container/80">
              auto_awesome
            </span>
            <h3 className="font-headline-sm mb-2">The Baker&apos;s Secret</h3>
            <p className="font-body-md opacity-90 italic leading-relaxed">
              &ldquo;{product.bakerNote}&rdquo;
            </p>
            <p className="mt-3 font-label-lg">— Roops</p>
          </div>
        </section>
      </div>

      {/* Bottom action bar */}
      <footer className="fixed bottom-0 md:bottom-auto md:relative w-full bg-surface-container-high border-t border-outline-variant/30 px-margin-mobile py-4 pb-8 md:pb-4 z-40 md:mt-8">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          {cartQty > 0 ? (
            <div className="flex items-center bg-surface-container-highest rounded-full border border-outline-variant/50 px-2 py-1">
              <button
                type="button"
                onClick={handleDecrementCart}
                className="p-2 text-on-surface hover:scale-110 active:scale-90 transition-transform"
              >
                <span className="material-symbols-outlined">remove</span>
              </button>
              <span className="px-4 font-headline-sm min-w-[3ch] text-center">{cartQty}</span>
              <button
                type="button"
                onClick={handleIncrementCart}
                className="p-2 text-on-surface hover:scale-110 active:scale-90 transition-transform"
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center bg-surface-container-highest rounded-full border border-outline-variant/50 px-2 py-1">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 text-on-surface hover:scale-110 active:scale-90 transition-transform"
              >
                <span className="material-symbols-outlined">remove</span>
              </button>
              <span className="px-4 font-headline-sm min-w-[3ch] text-center">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 text-on-surface hover:scale-110 active:scale-90 transition-transform"
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={cartQty > 0 ? handleIncrementCart : handleAdd}
            className={`flex-1 font-label-lg py-4 rounded-full shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 ${
              added
                ? "bg-secondary text-on-secondary"
                : "bg-primary text-on-primary"
            }`}
          >
            {added ? (
              <>
                <span className="material-symbols-outlined">check</span>
                Added!
              </>
            ) : cartQty > 0 ? (
              <>Add More • {formatPrice(product.price)}</>
            ) : (
              <>Add to Cart • {formatPrice(product.price * quantity)}</>
            )}
          </button>
        </div>
        <div className="hidden md:flex justify-center mt-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="text-on-surface-variant font-label-lg hover:text-primary transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to menu
          </button>
        </div>
      </footer>
    </>
  );
}
