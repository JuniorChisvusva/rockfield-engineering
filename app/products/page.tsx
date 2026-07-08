import type { Metadata } from "next";
import Products from "@/components/Products";
import { getProductCards } from "@/lib/product-content";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Rockfield Engineering's full range of bearings, oil seals, vee belts, sprockets, pulleys, couplings and transmission chains.",
};

export default function ProductsPage() {
  const products = getProductCards();
  return <Products products={products} />;
}
