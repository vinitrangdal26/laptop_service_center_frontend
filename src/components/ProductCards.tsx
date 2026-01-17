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
    <section className="py-16 md:py-24 bg-gray-950/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="gta-heading text-4xl md:text-6xl text-white mb-4">
            FEATURED INVENTORY
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto font-sans">
            Certified pre-owned devices with warranty and quality guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group glass-card rounded-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300 hover:shadow-glow-secondary"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="gta-heading text-xs bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-white px-3 py-1 rounded-full shadow-lg">
                    {product.badge}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="gta-heading text-xl text-white mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-white/60 mb-4 font-sans">{product.specs}</p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-400">
                    {product.price}
                  </span>
                  <Button 
                    asChild 
                    variant="outline" 
                    className="gta-heading text-sm border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white transition-colors duration-300"
                  >
                    <Link to="/products">View Details</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="gta-heading bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-white hover:scale-105 transition-transform duration-300">
            <Link to="/products">Browse All Inventory</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductCards;