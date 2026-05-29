import { getProducts, getCategories } from "@/lib/store";
import { MenuClient } from "@/components/MenuClient";

export const metadata = {
  title: "Menu | Roops Delights",
};

export default function MenuPage() {
  const products = getProducts();
  const categories = getCategories();

  return <MenuClient products={products} categories={categories} />;
}
