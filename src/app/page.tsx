import Link from "next/link";
import Image from "next/image";
import { getFeaturedProducts, getSiteConfig } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const site = getSiteConfig();
  const featured = getFeaturedProducts().slice(0, 3);
  const heroImage =
    site.heroImage ??
    featured.find((p) => p.category === "cakes")?.image ??
    featured[0]?.image ??
    "/logo.png";

  return (
    <div className="max-content">
      {/* Hero — full-width cake image */}
      <section className="relative w-full overflow-hidden">
        <div className="relative h-[62vh] min-h-[420px] max-h-[640px] w-full">
          <Image
            src={heroImage}
            alt="Beautiful handcrafted cake from Roops Delights"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-container/90 via-primary-container/35 to-black/10" />
          <div className="absolute inset-0 flex flex-col items-center justify-end px-margin-mobile pb-10 md:pb-14 text-center">
            <h1 className="font-script text-5xl md:text-6xl text-white mb-2 drop-shadow-sm">
              {site.name}
            </h1>
            <p className="font-label-lg text-white/90 uppercase tracking-widest mb-3">
              {site.tagline}
            </p>
            <p className="font-body-md text-white/80 max-w-md mb-8">
              {site.heroCaption ??
                "Artisan home-baked delights crafted with love. Order online and track via WhatsApp."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link
                href="/menu"
                className="bg-white text-primary px-8 py-3 rounded-xl font-label-lg text-center shadow-lg hover:bg-primary-fixed transition-colors active:scale-95"
              >
                Browse Menu
              </Link>
              <Link
                href="/about"
                className="border-2 border-white/80 text-white px-8 py-3 rounded-xl font-label-lg text-center hover:bg-white/10 transition-colors active:scale-95"
              >
                Our Story
              </Link>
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
