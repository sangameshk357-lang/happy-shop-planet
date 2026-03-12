import { categories } from "@/data/products";
import { motion } from "framer-motion";

export const CategorySection = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="mb-10 text-center">
        <h2 className="font-display text-3xl font-bold text-foreground">Browse Categories</h2>
        <p className="mt-2 font-body text-muted-foreground">Find what you need, fresh and fast</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {categories.map((cat, i) => (
          <motion.button
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="group flex flex-col items-center gap-3 rounded-2xl border bg-card p-5 transition-shadow hover:shadow-lg"
          >
            <span className="text-3xl">{cat.icon}</span>
            <span className="font-body text-sm font-medium text-foreground">{cat.name}</span>
            <span className="font-body text-xs text-muted-foreground">{cat.count} items</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
};
