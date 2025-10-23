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
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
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
              className="group bg-card rounded-lg overflow-hidden border border-border hover-lift"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                    {product.badge}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-card-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{product.specs}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold font-mono text-primary">
                    {product.price}
                  </span>
                  <Button asChild variant="outline" size="sm">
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