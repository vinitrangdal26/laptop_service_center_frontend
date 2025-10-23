import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import laptop1 from "@/assets/laptop-1.jpg";
import laptop2 from "@/assets/laptop-2.jpg";
import phones from "@/assets/phones-1.jpg";

const products = [
  {
    id: "laptops",
    category: "Refurbished Laptops",
    items: [
      {
        image: laptop1,
        name: "Dell Latitude 7420",
        specs: ["Intel Core i7-1185G7", "16GB DDR4 RAM", "512GB NVMe SSD", "14\" FHD Display"],
        condition: "Grade A",
        price: "$649",
        warranty: "90-day warranty",
      },
      {
        image: laptop2,
        name: "HP EliteBook 840 G6",
        specs: ["Intel Core i5-8265U", "8GB DDR4 RAM", "256GB SSD", "14\" Display"],
        condition: "Grade A",
        price: "$449",
        warranty: "90-day warranty",
      },
      {
        image: laptop1,
        name: "Lenovo ThinkPad T490",
        specs: ["Intel Core i7-8565U", "16GB RAM", "512GB SSD", "14\" FHD IPS"],
        condition: "Grade B",
        price: "$579",
        warranty: "90-day warranty",
      },
    ],
  },
  {
    id: "mobile",
    category: "Mobile Devices",
    items: [
      {
        image: phones,
        name: "iPhone 12 Pro",
        specs: ["128GB Storage", "Unlocked", "All Colors Available", "6.1\" Display"],
        condition: "Grade A",
        price: "$499",
        warranty: "90-day warranty",
      },
      {
        image: phones,
        name: "Samsung Galaxy S21",
        specs: ["256GB Storage", "Unlocked", "5G Compatible", "6.2\" Display"],
        condition: "Grade A",
        price: "$429",
        warranty: "90-day warranty",
      },
    ],
  },
  {
    id: "accessories",
    category: "Accessories",
    items: [
      {
        image: laptop1,
        name: "Laptop Chargers",
        specs: ["Universal compatibility", "65W-90W options", "6ft cable", "Certified safe"],
        condition: "New",
        price: "$29",
        warranty: "30-day warranty",
      },
      {
        image: laptop2,
        name: "Laptop Bags",
        specs: ["15-17\" compatibility", "Padded protection", "Multiple pockets", "Water resistant"],
        condition: "New",
        price: "$39",
        warranty: "30-day warranty",
      },
    ],
  },
];

const Products = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="py-20 md:py-32 bg-gradient-to-b from-vanilla to-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6">
            Certified Refurbished
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Quality devices at unbeatable prices. Every device tested, cleaned, and certified.
          </p>
        </div>
      </section>

      {products.map((category) => (
        <section
          key={category.id}
          id={category.id}
          className="py-16 md:py-24 bg-background scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-12 text-center">
              {category.category}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.items.map((item, index) => (
                <div
                  key={index}
                  className="bg-card rounded-lg overflow-hidden border border-border hover-lift"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                        {item.condition}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">
                      {item.name}
                    </h3>
                    <ul className="space-y-2 mb-4">
                      {item.specs.map((spec, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="inline-block w-1 h-1 rounded-full bg-primary mt-1.5" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-primary mb-4">{item.warranty}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold font-mono text-primary">
                        {item.price}
                      </span>
                      <Button variant="outline" size="sm">
                        Contact to Buy
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 md:py-24 bg-vanilla">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            Why Buy Refurbished?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">70%</div>
              <p className="text-muted-foreground">Average savings vs. new</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">90</div>
              <p className="text-muted-foreground">Days warranty included</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <p className="text-muted-foreground">Quality tested devices</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;