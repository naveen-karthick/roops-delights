"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { useCart } from "@/context/CartContext";

const navItems = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/menu", label: "Menu", icon: "restaurant_menu" },
  { href: "/cart", label: "Cart", icon: "shopping_cart", isCart: true },
  { href: "/about", label: "About", icon: "person_celebrate" },
];

function CartButton({ className = "" }: { className?: string }) {
  const { itemCount, isOpen, toggleCart } = useCart();

  return (
    <button
      type="button"
      onClick={toggleCart}
      className={`relative text-primary active:scale-95 transition-transform ${className}`}
      aria-label={isOpen ? "Close cart" : "Open cart"}
      aria-expanded={isOpen}
    >
      <span
        className="material-symbols-outlined"
        style={isOpen ? { fontVariationSettings: "'FILL' 1" } : undefined}
      >
        shopping_bag
      </span>
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-on-primary text-[10px] font-bold rounded-full flex items-center justify-center">
          {itemCount > 9 ? "9+" : itemCount}
        </span>
      )}
    </button>
  );
}

export function Header() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="fixed top-0 w-full z-50 bg-surface border-b border-outline/10 shadow-sm">
      <div className="max-content flex justify-between items-center px-margin-mobile py-3 md:py-4">
        <Logo size="sm" showTagline={false} />

        <nav className="hidden md:flex items-center gap-6 ml-auto mr-6">
          {navItems
            .filter((item) => !item.isCart)
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-label-lg transition-colors ${
                  pathname === item.href
                    ? "text-primary"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
          <Link
            href="/login"
            className="font-label-lg text-on-surface-variant hover:text-primary transition-colors"
          >
            Sign In
          </Link>
        </nav>

        <CartButton />
      </div>
    </header>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const { itemCount, isOpen, toggleCart } = useCart();

  if (pathname.startsWith("/admin")) return null;

  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 bg-surface-container-high border-t border-outline-variant/30 shadow-lg rounded-t-xl">
      <div className="flex justify-around items-center px-4 pb-4 pt-2">
        {navItems.map((item) => {
          if (item.isCart) {
            return (
              <button
                key={item.href}
                type="button"
                onClick={toggleCart}
                className={`flex flex-col items-center justify-center transition-all relative ${
                  isOpen
                    ? "text-primary bg-primary-fixed/40 rounded-full px-4 py-1"
                    : "text-on-surface-variant/70 hover:text-primary"
                }`}
                aria-label={isOpen ? "Close cart" : "Open cart"}
                aria-expanded={isOpen}
              >
                <span
                  className="material-symbols-outlined"
                  style={isOpen ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {item.icon}
                </span>
                <span className={`font-label-md text-[10px] ${isOpen ? "font-bold" : ""}`}>
                  {item.label}
                </span>
                {itemCount > 0 && (
                  <span className="absolute top-0 right-2 w-3.5 h-3.5 bg-primary text-on-primary text-[8px] font-bold rounded-full flex items-center justify-center">
                    {itemCount > 9 ? "9+" : itemCount}
                  </span>
                )}
              </button>
            );
          }

          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center transition-all relative ${
                active
                  ? "text-primary bg-primary-fixed/40 rounded-full px-4 py-1"
                  : "text-on-surface-variant/70 hover:text-primary"
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className={`font-label-md text-[10px] ${active ? "font-bold" : ""}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
