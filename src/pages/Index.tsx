import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CategorySection } from "@/components/CategorySection";
import { ProductsSection } from "@/components/ProductsSection";
import { PromoBanner } from "@/components/PromoBanner";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <CategorySection />
      <ProductsSection />
      <PromoBanner />
      <Footer />
    </div>
  );
};

export default Index;
