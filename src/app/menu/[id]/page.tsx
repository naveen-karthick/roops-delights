import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById } from "@/lib/store";
import { ProductDetail } from "@/components/ProductDetail";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Not Found | Roops Delights" };
  return { title: `${product.name} | Roops Delights` };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  return (
    <>
      <div className="md:hidden fixed top-16 left-0 right-0 z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30">
        <div className="flex justify-between items-center px-margin-mobile py-3">
          <Link href="/menu" className="flex items-center justify-center p-1 rounded-full">
            <span className="material-symbols-outlined text-on-surface">arrow_back</span>
          </Link>
          <h1 className="font-headline-sm text-on-surface">Menu</h1>
          <div className="w-8" />
        </div>
      </div>
      <div className="md:pt-0 pt-12">
        <ProductDetail product={product} />
      </div>
    </>
  );
}
