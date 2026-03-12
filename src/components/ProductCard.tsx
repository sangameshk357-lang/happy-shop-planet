import { Product } from "@/data/products";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Plus, Star } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  index: number;
}

export const ProductCard = ({ product, index }: ProductCardProps) => {
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-xl"
    >
      {product.badge && (
        <span className={`absolute left-3 top-3 z-10 rounded-full px-3 py-1 font-body text-[10px] font-bold uppercase tracking-wider ${
          product.badge === "Sale" ? "bg-destructive text-destructive-foreground" :
          product.badge === "Organic" ? "bg-primary text-primary-foreground" :
          product.badge === "New" ? "bg-secondary text-secondary-foreground" :
          "bg-warm text-warm-foreground"
        }`}>
          {product.badge}
        </span>
      )}

      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-foreground/10 backdrop-blur-[2px]"
        >
          <Button onClick={handleAdd} className="gap-2 rounded-full">
            <Plus className="h-4 w-4" /> Add to Cart
          </Button>
        </motion.div>
      </div>

      <div className="p-4">
        <div className="mb-1 flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-secondary text-secondary" />
          <span className="font-body text-xs font-medium text-muted-foreground">{product.rating}</span>
        </div>
        <h3 className="font-body text-sm font-semibold text-foreground">{product.name}</h3>
        <p className="font-body text-xs text-muted-foreground">{product.unit}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-body text-lg font-bold text-foreground">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="font-body text-xs text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <Button onClick={handleAdd} size="icon" variant="outline" className="h-8 w-8 rounded-full">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
