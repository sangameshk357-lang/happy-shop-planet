import { Button } from "@/components/ui/button";
import { ArrowRight, Truck, Shield, Leaf } from "lucide-react";
import { motion } from "framer-motion";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5">
              <Leaf className="h-4 w-4 text-primary" />
              <span className="font-body text-xs font-medium text-primary">100% Fresh & Organic</span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
              Farm Fresh
              <br />
              <span className="text-primary">Groceries</span>
              <br />
              Delivered Daily
            </h1>

            <p className="max-w-md font-body text-lg text-muted-foreground">
              From local farms to your doorstep. Fresh produce, organic selections, and everyday essentials at unbeatable prices.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="gap-2 rounded-full px-8">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8">
                View Deals
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              {[
                { icon: Truck, label: "Free Delivery", sub: "Orders $50+" },
                { icon: Shield, label: "Freshness Guarantee", sub: "100% quality" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                    <item.icon className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-foreground">{item.label}</p>
                    <p className="font-body text-xs text-muted-foreground">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto w-[420px]">
              <div className="absolute -inset-4 rounded-full bg-primary/10 blur-3xl" />
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=600&fit=crop"
                alt="Fresh groceries including fruits and vegetables"
                className="relative rounded-3xl object-cover shadow-2xl"
              />
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -left-8 rounded-2xl border bg-card p-4 shadow-lg"
              >
                <p className="font-body text-xs text-muted-foreground">Today's deal</p>
                <p className="font-display text-lg font-bold text-primary">30% Off</p>
                <p className="font-body text-xs text-foreground">Organic Fruits</p>
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -right-6 top-8 rounded-2xl border bg-card p-4 shadow-lg"
              >
                <p className="font-body text-2xl">🚚</p>
                <p className="font-body text-xs font-semibold text-foreground">30 min</p>
                <p className="font-body text-[10px] text-muted-foreground">delivery</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
