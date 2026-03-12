import { useState } from "react";
import { products, categories } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/button";

export const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all" ? products : products.filter((p) => p.category === activeCategory);

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-3xl font-bold text-foreground">Featured Products</h2>
          <p className="mt-1 font-body text-muted-foreground">Hand-picked for freshness and quality</p>
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <Button
          variant={activeCategory === "all" ? "default" : "outline"}
          size="sm"
          className="rounded-full"
          onClick={() => setActiveCategory("all")}
        >
          All
        </Button>
        {categories.slice(0, 6).map((cat) => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? "default" : "outline"}
            size="sm"
            className="rounded-full"
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.icon} {cat.name}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
};
