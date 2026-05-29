import { NextResponse } from "next/server";
import { getProducts, getCategories, getSiteConfig } from "@/lib/store";

export async function GET() {
  return NextResponse.json({
    site: getSiteConfig(),
    categories: getCategories(),
    products: getProducts(),
  });
}
