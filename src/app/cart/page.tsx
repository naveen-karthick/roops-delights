import { getProducts, getSiteConfig } from "@/lib/store";
import { CartPageClient } from "@/components/CartPageClient";

export const metadata = {
  title: "Cart | Roops Delights",
};

export default function CartPage() {
  const products = getProducts();
  const site = getSiteConfig();

  return <CartPageClient products={products} whatsappNumber={site.whatsappNumber} />;
}
