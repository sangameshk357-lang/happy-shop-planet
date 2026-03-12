import { Leaf } from "lucide-react";

export const Footer = () => {
  const links = {
    Shop: ["Fruits & Vegetables", "Dairy & Eggs", "Meat & Fish", "Bakery", "Beverages"],
    Company: ["About Us", "Careers", "Blog", "Press"],
    Support: ["Help Center", "Delivery Info", "Returns", "Contact Us"],
  };

  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="font-display text-lg font-bold">FreshCart</span>
            </div>
            <p className="font-body text-sm text-muted-foreground">
              Farm-fresh groceries delivered to your door. Quality you can taste, prices you'll love.
            </p>
          </div>

          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="mb-4 font-body text-sm font-semibold text-foreground">{title}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="font-body text-sm text-muted-foreground transition-colors hover:text-primary">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t pt-6 text-center">
          <p className="font-body text-xs text-muted-foreground">
            © 2026 FreshCart. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
