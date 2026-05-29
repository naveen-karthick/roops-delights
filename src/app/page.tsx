import Link from "next/link";
import Image from "next/image";
import { getFeaturedProducts, getSiteConfig } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const site = getSiteConfig();
  const featured = getFeaturedProducts().slice(0, 3);

  return (
    <div className="max-content">
      {/* Hero */}
      <section className="px-margin-mobile py-8 md:py-16">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
            <Image
              src="/logo.png"
              alt="Roops Delights"
              width={160}
              height={160}
              className="mb-6"
              priority
            />
            <h1 className="font-script text-5xl md:text-6xl text-primary mb-2">
              {site.name}
            </h1>
            <p className="font-label-lg text-on-surface-variant uppercase tracking-widest mb-4">
              {site.tagline}
            </p>
            <p className="font-body-md text-on-surface-variant max-w-md mb-8">
              Artisan home-baked delights crafted with love. Browse our menu, place your order,
              and track it easily through WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link
                href="/menu"
                className="bg-primary text-on-primary px-8 py-3 rounded-xl font-label-lg text-center shadow-md hover:bg-primary-container transition-colors active:scale-95"
              >
                Browse Menu
              </Link>
              <Link
                href="/about"
                className="border-2 border-primary text-primary px-8 py-3 rounded-xl font-label-lg text-center hover:bg-primary-fixed/30 transition-colors active:scale-95"
              >
                Our Story
              </Link>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="relative aspect-[4/5] max-w-md mx-auto rounded-xl overflow-hidden shadow-lg">
              <Image
                src={featured[0]?.image || "/logo.png"}
                alt="Featured bake"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-container/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-on-primary">
                <p className="font-label-lg uppercase tracking-widest text-primary-fixed mb-1">
                  Featured
                </p>
                <h2 className="font-headline-md">{featured[0]?.name}</h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="px-margin-mobile py-8 md:py-12 bg-surface-container-low">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-headline-md text-primary">Popular Picks</h2>
          <Link href="/menu" className="font-label-lg text-primary hover:underline">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="px-margin-mobile py-12 md:py-16">
        <div className="bg-primary-container text-on-primary-container rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="relative z-10">
            <span className="material-symbols-outlined text-4xl mb-4 block">chat</span>
            <h2 className="font-headline-md mb-3">Track Your Order on WhatsApp</h2>
            <p className="font-body-md opacity-90 max-w-lg mx-auto mb-6">
              Once you place an order, you&apos;ll receive your order number. Message us on
              WhatsApp anytime to check the status of your delicious treats.
            </p>
            <Link
              href="/menu"
              className="inline-block bg-on-primary text-primary px-8 py-3 rounded-full font-label-lg active:scale-95 transition-transform"
            >
              Start Ordering
            </Link>
          </div>
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -mr-24 -mt-24" />
        </div>
      </section>
    </div>
  );
}
