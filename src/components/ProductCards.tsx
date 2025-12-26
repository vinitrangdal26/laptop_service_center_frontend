import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import laptop1 from "@/assets/laptop-1.jpg";
import laptop2 from "@/assets/laptop-2.jpg";
import phones from "@/assets/phones-1.jpg";

const products = [
  {
    image: laptop1,
    name: "Dell Latitude 7420",
    specs: "Intel i7 • 16GB RAM • 512GB SSD",
    price: "$649",
    badge: "Best Seller",
  },
  {
    image: laptop2,
    name: "HP EliteBook 840",
    specs: "Intel i5 • 8GB RAM • 256GB SSD",
    price: "$449",
    badge: "Great Deal",
  },
  {
    image: phones,
    name: "iPhone 12 Pro",
    specs: "128GB • Unlocked • Grade A",
    price: "$499",
    badge: "Limited Stock",
  },
];

const ProductCards = () => {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-brand-radial opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Refurbished Deals
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Certified pre-owned devices with warranty and quality guarantee
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-primary/20 hover:border-secondary/50 hover:shadow-glow hover:-translate-y-2 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-brand-gradient text-white px-3 py-1 rounded-full text-xs font-medium shadow-glow-sm">
                    {product.badge}
                  </span>
                </div>
              </div>

              <div className="p-6 bg-card/80 backdrop-blur-sm">
                <h3 className="text-xl font-semibold text-card-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{product.specs}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold font-mono bg-brand-gradient bg-clip-text text-transparent">
                    {product.price}
                  </span>
                  <Button 
                    asChild 
                    variant="outline" 
                    size="sm"
                    className="border-primary/50 hover:bg-primary/10 hover:border-primary hover:shadow-glow-sm transition-all duration-300"
                  >
                    <Link to="/products">Quick View</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg">
            <Link to="/products">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductCards;