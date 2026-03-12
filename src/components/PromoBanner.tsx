import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const PromoBanner = () => {
  return (
    <section className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl bg-primary p-8 md:p-12"
      >
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-primary-foreground/5 blur-2xl" />

        <div className="relative grid items-center gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-4xl">
              Get 20% Off Your First Order
            </h2>
            <p className="max-w-sm font-body text-primary-foreground/80">
              Sign up for our newsletter and receive an exclusive discount on your first grocery delivery.
            </p>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="rounded-full border-primary-foreground/20 bg-primary-foreground/10 px-6 py-3 font-body text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
              />
              <Button variant="secondary" className="rounded-full px-6">
                Subscribe
              </Button>
            </div>
          </div>
          <div className="hidden text-right text-8xl md:block">🛒</div>
        </div>
      </motion.div>
    </section>
  );
};
